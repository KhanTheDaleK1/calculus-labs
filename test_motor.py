import serial
import time
import argparse

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description='Test motor serial communication.')
    parser.add_argument('--port', type=str, default='/dev/ttyACM0', help='Serial port path')
    args = parser.parse_args()

    try:
        # * Connect
        ser = serial.Serial(args.port, 9600, timeout=1)
        
        # ! HACK: Wait for Arduino auto-reset/reboot after serial connection.
        time.sleep(2) # Wait for reboot
        
        # * Send Forward Command
        print("Sending Forward Command...")
        ser.write(b'F') # Send 'F'
        
        # * Read Response
        start = time.time()
        while time.time() - start < 3:
            if ser.in_waiting:
                line = ser.readline().decode('utf-8', errors='ignore').strip()
                print(f"Received: {line}")
    
        # * Send Stop
        print("Sending Stop...")
        ser.write(b'S')
    
    except Exception as e:
        print(f"Error: {e}")