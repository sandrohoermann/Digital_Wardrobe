from mfrc522 import SimpleMFRC522
import RPi.GPIO as GPIO
import websocket
import json
import time

reader = SimpleMFRC522()

#checks for new scans and sends them to the server
def send_scanned_ids(ws):
    while True:
        id, text = reader.read()

        if id is not None:
            print(f"Sending ID: {id}.")
            ws.send(str(id))

        time.sleep(2)

#defines what should be done once a connection is established    
def on_open(ws):
    print("Connection to Server is being established")
    send_scanned_ids(ws)

#defines what should be done if an error occures
def on_error(ws, error):
    print(f"Error: {error}")

#defines what should be done when the connection is closed
def on_close(ws, close_status_code, close_msg):
    print("Connection to server closed.")
    exit()

if __name__ == "__main__":
    GPIO.cleanup()
    ws = websocket.WebSocketApp(
        "ws://10.147.20.219:3000/?client=scanner",
        on_open=on_open,
        on_error=on_error,
        on_close=on_close
    )

ws.run_forever()