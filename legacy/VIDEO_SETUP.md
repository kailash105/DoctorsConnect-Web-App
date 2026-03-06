# Video Background Setup Guide

## How to Add Your Video

1. **Create a `videos` folder** in your project directory:
   ```
   Hospital/
   └── videos/
       └── healthcare-video.mp4
   ```

2. **Video Requirements:**
   - **Format**: MP4 (H.264 codec recommended)
   - **Resolution**: 1920x1080 (Full HD) or higher
   - **Aspect Ratio**: 16:9
   - **Duration**: 10-30 seconds (will loop automatically)
   - **File Size**: Keep under 10MB for web performance
   - **Content**: Healthcare/medical themed (doctors, hospitals, medical equipment, etc.)

3. **Recommended Video Topics:**
   - Doctors and healthcare professionals working
   - Modern hospital facilities
   - Medical equipment and technology
   - Healthcare team collaboration
   - Patient care scenarios
   - Medical symbols (stethoscopes, medical cross, etc.)

## Where to Get Videos

### Free Sources:
1. **Pexels Videos**: https://www.pexels.com/videos/medical/
2. **Pixabay**: https://pixabay.com/videos/search/medical/
3. **Coverr**: https://coverr.co/tags/medical
4. **Videvo**: https://www.videvo.net/stock-video-footage/medical/

### AI-Generated Videos:
1. **Runway ML**: https://runwayml.com/
2. **Synthesia**: https://www.synthesia.io/
3. **D-ID**: https://www.d-id.com/
4. **Pika Labs**: https://pika.art/

### Tips for Video Selection:
- Choose videos with slow, smooth movements
- Avoid fast-paced or distracting content
- Ensure the video complements (not distracts from) the text
- Use videos with good lighting
- Prefer videos without people's faces (for privacy) or use generic footage

## Current Setup

The website currently shows an **animated gradient background** as a fallback until you add your video. The gradient provides a professional, modern look while you prepare your video.

Once you add the video file to `videos/healthcare-video.mp4`, it will automatically replace the gradient background.

## Multiple Video Formats (Optional)

For better browser compatibility, you can add multiple video formats:

```html
<video class="video-background" autoplay muted loop playsinline>
    <source src="videos/healthcare-video.mp4" type="video/mp4">
    <source src="videos/healthcare-video.webm" type="video/webm">
</video>
```

## Video Optimization Tips

1. **Compress your video** using tools like:
   - HandBrake: https://handbrake.fr/
   - FFmpeg: https://ffmpeg.org/
   - Online: https://www.freeconvert.com/video-compressor

2. **Reduce file size** by:
   - Lowering bitrate (2-5 Mbps is usually sufficient)
   - Reducing resolution if needed (1920x1080 is recommended)
   - Shortening duration (10-30 seconds loops well)

3. **Test performance** - Ensure the video loads quickly on various devices

## Current Behavior

- Video plays automatically on page load
- Video is muted (required for autoplay)
- Video loops continuously
- Animated gradient shows as fallback
- Overlay ensures text remains readable




