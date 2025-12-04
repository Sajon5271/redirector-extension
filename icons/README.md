# Icons

The extension requires PNG icons in the following sizes:
- 16x16 (icon16.png)
- 32x32 (icon32.png)
- 48x48 (icon48.png)
- 128x128 (icon128.png)

An SVG template (icon.svg) has been provided. You can convert it to PNG using:

## Online Tools
- [CloudConvert](https://cloudconvert.com/svg-to-png)
- [Convertio](https://convertio.co/svg-png/)

## Command Line (ImageMagick)
```bash
convert -background none icon.svg -resize 16x16 icon16.png
convert -background none icon.svg -resize 32x32 icon32.png
convert -background none icon.svg -resize 48x48 icon48.png
convert -background none icon.svg -resize 128x128 icon128.png
```

## Node.js (sharp)
```bash
npm install sharp-cli -g
sharp -i icon.svg -o icon16.png resize 16 16
sharp -i icon.svg -o icon32.png resize 32 32
sharp -i icon.svg -o icon48.png resize 48 48
sharp -i icon.svg -o icon128.png resize 128 128
```

Place the generated PNG files in this directory.
