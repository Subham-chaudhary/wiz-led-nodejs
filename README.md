# Wiz LED Control Node.js

Control your Wiz smart bulbs with audio! `wiz-led-control-nodejs` is a Node.js application that listens to audio input, processes it to determine its characteristics like sample rate, channels, duration, and loudness, and then changes the color of your Wiz smart bulbs based on these audio properties.

## Features

- Discover Wiz bulbs on your network.
- Process audio input in real-time.
- Change bulb colors based on the audio's sample rate, channels, duration, and loudness.

## Installation

Before installing, ensure you have Node.js and npm (Node Package Manager) installed on your system.

1. Clone the repository to your local machine.
   ```
   git clone https://github.com/yourusername/wiz-led-control-nodejs.git
   ```
2. Navigate to the cloned directory.
   ```
   cd wiz-led-control-nodejs
   ```
3. Install the required dependencies.
   ```
   npm install
   ```

### Optional
1. Windows

    - Download: Go to the official SourceForge project page or a trusted software download site like Uptodown and download the fmedia executable file (e.g., fmedia-0.29-win-x64.zip).
    - Extract: Extract the contents of the downloaded ZIP file to a folder of your choice on your computer.
    - Run: Navigate to the extracted folder and open power shell or command prompt. Paste the following command:
     ```./fmedia --install```
   - Note: fmedia is a portable application, meaning it doesn't require a traditional installation process. You can simply run it from the extracted folder. 
  
2. macOS

    - Download: Download the fmedia application file (e.g., fmedia.dmg) from a trusted source, such as Uptodown.
    - Install: Locate the downloaded .dmg file in your Downloads folder and open it to begin the installation. 

3. Linux
   - You can usually install these using your system's package manager: 
   - Install Package:  ```sudo apt install fmedia``` 

## Usage

To start controlling your Wiz bulbs with audio, run the following command in the terminal:
```
node index.js
```

Ensure your computer's audio input is set up correctly to capture the desired audio source.

## How It Works

1. The application uses the `wikari` library to discover Wiz bulbs on the network.
2. It then starts capturing audio using the `fmedia` command and processes this audio in real-time.
3. For each chunk of audio data, the application calculates various audio properties and maps these to colors.
4. The Wiz bulb colors are then updated in real-time based on the audio input, creating an immersive audio-visual experience.

## Contributing

Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
