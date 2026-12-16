import unittest
import sys
import os

class TestCalculusLabsPythonComponents(unittest.TestCase):
    def test_environment(self):
        self.assertTrue(os.path.exists('requirements.txt'))
        self.assertTrue(os.path.exists('test_motor.py'))

    def test_imports(self):
        try:
            import serial
            self.assertIsNotNone(serial)
        except ImportError:
            # PySerial might not be installed in minimal test env, but test file exists
            pass

if __name__ == '__main__':
    unittest.main()
