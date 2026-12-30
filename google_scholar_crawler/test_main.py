import os
import unittest
from unittest.mock import patch

with patch.dict(os.environ, GOOGLE_SCHOLAR_ID="author"):
    import main


def profile(total="1,234", author="author"):
    return main.parse_profile_html(f"""
        <div id="gsc_prf_in">Test Author</div>
        <table id="gsc_rsb_st"><tbody><tr>
          <td>Citations</td><td class="gsc_rsb_std">{total}</td>
          <td class="gsc_rsb_std">900</td>
        </tr></tbody></table>
        <div class="gsc_a_tr">
          <a class="gsc_a_at" href="?citation_for_view={author}:paper">Paper</a>
          <span class="gsc_a_c">12*</span>
        </div>
    """, "TEST")


class CitationTests(unittest.TestCase):
    def test_uses_all_time_metric_even_with_partial_publication_list(self):
        result = profile()
        main.validate_profile(result)
        self.assertEqual(result["citedby"], 1234)
        self.assertEqual(result["citedby5y"], 900)
        self.assertEqual(result["publications"]["author:paper"]["num_citations"], 12)

    def test_rejects_invalid_metrics_and_wrong_author(self):
        for total in ("", "N/A", "1 of 2"):
            with self.subTest(total=total), self.assertRaises(ValueError):
                profile(total)
        with self.assertRaises(ValueError):
            main.validate_profile(profile(author="someone_else"))

    @patch("main.write_results")
    @patch("main.load_previous_profile")
    @patch("main.fetch_profile")
    def test_scholar_corrections_replace_old_counts(self, fetch, previous, write):
        previous.return_value = profile("1,250")
        fetch.return_value = profile("1,234")
        self.assertEqual(main.refresh(False), main.SUCCESS_EXIT)
        write.assert_called_once_with(fetch.return_value)

    @patch("main.write_results")
    @patch("main.load_previous_profile")
    @patch("main.fetch_profile", side_effect=RuntimeError("blocked"))
    def test_blocked_fetch_preserves_original_timestamp(self, fetch, previous, write):
        previous.return_value = profile()
        original = dict(previous.return_value)
        self.assertEqual(main.refresh(False), main.STALE_EXIT)
        write.assert_called_once_with({**original, "source": "PREVIOUS"})
        previous.return_value = None
        self.assertEqual(main.refresh(True), main.FAIL_EXIT)
        write.assert_called_once()
