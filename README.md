This README provides a guide on how to setup this project properly. For further information about the project, take a look at the [Wiki](https://gitlab.mi.hdm-stuttgart.de/se3-projekt/digital-wardrobe/-/wikis/home).



# Setting up the project

## Requirements

* [GIT](https://git-scm.com/downloads)
* [Node.js and npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)
* [Docker Desktop](https://www.docker.com/products/docker-desktop/)

## Cloning the Project

To get a local instance of this project, navigate to the folder where you want to save the project locally. Then open the folder within the terminal and execute ```https://gitlab.mi.hdm-stuttgart.de/se3-projekt/digital-wardrobe.git```. You might need to log in with your credentials. Once the project is cloned, it is recommended to proceed further within your preferred IDE.

## Frontend

* Navigate to the ```/frontend``` folder within the project.
* Execute ```npm install``` to install all the dependencies needed within the frontend.
* To start the frontend, execute ```npm run dev```.

> When you're on the Website, you first have to sign up in order to be able to see the clothing items. For this, click on the "User Icon" in the top right corner and sign up or log yourself in.

## Backend & Database

* Navigate to ```/container``` in your project folder.
* To start the backend, including the database, run ```docker compose up -d``` (For this, Docker Desktop need to be running).

If you get an error, try creating a backend-docker.log in root/backend 

### If you want to have mock Data in your database:
* Drop all existing databases related to the project.
* Navigate to ```/backend```.
* Execute ```npm install``` to install all the dependencies needed within the backend.
* Run ```npm run seed```.


## Hardware

Please note that the backend needs to be running in order for the scanner to be able to connect.

In order to make testing the functionality of the hardware easier, we decided to create a mock scanner, acting like the real hardware part.

### Using the mock scanner (Recommended)

* Navigate to /backend/src/mock_scanner/mockWebsocketScanner.ts within the project folder.
* Follow the instructions given in the beginning of the file.

### Using the actual Hardware

#### Requirements:

* Raspberry Pi 4 Model B (including SD-Card)
* [RC522 RFID scanner module](https://www.amazon.de/AZDelivery-Reader-Arduino-Raspberry-gratis/dp/B01M28JAAZ/ref=sr_1_2?dib=eyJ2IjoiMSJ9.fikz84z6EyQCV1V28zfe8FgZvHpnKgq0my8oFhKINkQ5tbkxJ4WsBUxSpYk8-MxL3TRKp9VYryifAgnmG_U2felJvJcG8FDYGSauS--mQqk_ZRFm-ISemE48hrerfXZ6SVWeoODt9el9uy-l0ucD4MKPywK3M0jXUHCQiuX0-_JOGSgMDC-rWZoxNun2z6nhvlUHKMSjQ-QvVmwo37KsuuyUebsLVgr776bQpXscN3c.xNcjzkgCDMBKcAmPDo_ZTNLUcI7dSUYqSwmWlQE5DCk&dib_tag=se&keywords=RFID%2BRC522%2Bmodule&qid=1744209051&sr=8-2&th=1)
* Jumper cables (for connecting the scanner module to the raspi)

#### Setting up the Raspberry Pi
* Flash Raspberry Pi OS (64-Bit) onto the SD-Card
* Insert the SD-Card into the Raspberry Pi
* Clone this project onto the Raspberry Pi and open it in your preferred IDE
* Connect the scanner to your Raspberry Pi (Further information regarding the hardware setup can be read [here](https://www.az-delivery.de/en/products/rfid-kit-kostenfreies-e-book))

> In order to be able to test the Hardware from anywhere, we decided to use the ZeroTier VPN. For the Hardware to be
> able to connect to the backend, you need to create a profile within the ZeroTier to the network. If you want to try it 
> this way,
> * Please download [Zerotier](https://www.zerotier.com/download/) on the Pi and connect to the Network with the ID ```db64858fed15466a```.
>* Please download [Zerotier](https://www.zerotier.com/download/) on the computer you are running your backend on and connect to the Network with the ID ```db64858fed15466a```.
>* Then, write a mail to vs118@hdm-stuttgart.de in order to be unlocked as a network member.
>
>You will then receive a mail with your dedicated IP address which you need to insert into /hardware/scannerClient.py, line 37.

* Navigate to the /hardware folder
* Create a virtual environment, using ```python -m venv venv```
* Install the necessary dependencies, using pip
* Start the script on your Raspberry Pi



If you have concerns, regarding the safety of your devices within the VPN, you can of course also create your own VPN Network.