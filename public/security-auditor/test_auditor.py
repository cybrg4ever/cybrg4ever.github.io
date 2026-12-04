import unittest
from auditor import assess

class PolicyTests(unittest.TestCase):
    def titles(self, headers=(), html=""):
        return {f["title"] for f in assess(headers, "https", html)}
    def test_portfolio_meta(self):
        t=self.titles([("Strict-Transport-Security","max-age=31536000")], '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'self\'"><meta name="referrer" content="no-referrer">')
        self.assertEqual(t, {"MIME protection not observed","Framing policy not observed"})
    def test_meta_frame_not_enforced(self):
        self.assertIn("Framing policy not observed",self.titles(html='<meta http-equiv="Content-Security-Policy" content="frame-ancestors \'none\'">'))
    def test_header_frame(self):
        self.assertNotIn("Framing policy not observed",self.titles([("Content-Security-Policy","frame-ancestors 'none'")]))
    def test_invalid_frame(self):
        self.assertIn("Framing policy not observed",self.titles([("X-Frame-Options","invalid")]))
    def test_disabled_hsts(self):
        self.assertIn("HSTS not observed",self.titles([("Strict-Transport-Security","max-age=0")]))
    def test_unknown_html(self):
        self.assertNotIn("CSP not observed",self.titles(html=None))
    def test_invalid_meta(self):
        self.assertIn("CSP not observed",self.titles(html='<meta http-equiv="Content-Security-Policy" content="">'))
    def test_cookie_values_not_reported(self):
        result=assess([("Set-Cookie","session=synthetic-value")],"https","")
        self.assertNotIn("synthetic-value",str(result))
if __name__=="__main__":
    unittest.main()
