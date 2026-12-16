import unittest
import sys
import os

# Ensure project root is in python path
sys.path.insert(0, os.path.abspath(os.path.dirname(__file__)))

class TestCalculusLabsPythonComponents(unittest.TestCase):
    def test_patch_credits_script_exists(self):
        patch_script = os.path.join('web', 'wifi-lab', 'patch_credits.py')
        self.assertTrue(os.path.exists(patch_script), "patch_credits.py should exist")

    def test_requirements_file_exists(self):
        req_file = 'requirements.txt'
        self.assertTrue(os.path.exists(req_file), "requirements.txt should exist")
        with open(req_file, 'r') as f:
            content = f.read()
            self.assertIn('pyserial', content.lower(), "pyserial should be required")

    def test_motor_test_script_syntax(self):
        test_motor_path = 'test_motor.py'
        self.assertTrue(os.path.exists(test_motor_path), "test_motor.py should exist")
        # Compile/parse to check syntax validity
        with open(test_motor_path, 'r') as f:
            code_str = f.read()
        compiled = compile(code_str, test_motor_path, 'exec')
        self.assertIsNotNone(compiled, "test_motor.py should compile successfully")

if __name__ == '__main__':
    unittest.main()
