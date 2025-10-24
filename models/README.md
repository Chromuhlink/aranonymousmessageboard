# Models Folder

## Required File

Place your 3D model file here:

**Filename:** `sculpture.glb`  
**Format:** glTF Binary (.glb)  
**Max Size:** 5MB (smaller is better)

## How to Get a 3D Model

### Option 1: Create Your Own

**Beginner-Friendly Tools:**
- [Tinkercad](https://www.tinkercad.com/) - Browser-based, very easy
- [SketchUp Free](https://www.sketchup.com/plans-and-pricing/sketchup-free) - Simple modeling

**Professional Tools:**
- [Blender](https://www.blender.org/) - Free, powerful, industry-standard
- [Maya](https://www.autodesk.com/products/maya/) - Professional
- [Cinema 4D](https://www.maxon.net/en/cinema-4d) - Professional

### Option 2: Download Free Models

**Free Model Libraries:**
- [Sketchfab](https://sketchfab.com/) - Huge library, downloadable as glTF
- [Poly Pizza](https://poly.pizza/) - Free low-poly models
- [CGTrader Free](https://www.cgtrader.com/free-3d-models) - Various formats
- [TurboSquid Free](https://www.turbosquid.com/Search/3D-Models/free) - Professional models

### Option 3: Commission an Artist

- Hire a 3D artist on Fiverr or Upwork
- Specify you need a `.glb` file under 5MB
- Provide reference images

## Model Requirements

### File Format
- ✅ **Primary:** `.glb` (glTF Binary)
- ✅ **Alternative:** `.gltf` (with embedded or external textures)
- ❌ **Not Supported:** .obj, .fbx, .3ds, .max

### File Size
- **Ideal:** 1-2 MB
- **Maximum:** 5 MB
- **Why:** Mobile devices have limited memory and bandwidth

### Complexity
- **Vertices:** Keep under 50,000 triangles
- **Textures:** Use 512x512 or 1024x1024 (power of 2)
- **Materials:** Keep it simple (1-3 materials max)

## Optimization Tips

### Using Blender

1. **Reduce Polygon Count:**
   - Select object → Modifiers → Add Modifier → Decimate
   - Adjust ratio to reduce polygons

2. **Compress Textures:**
   - Use compressed image formats (JPEG for colors)
   - Reduce texture resolution

3. **Export Settings:**
   - File → Export → glTF 2.0 (.glb)
   - Format: glTF Binary (.glb)
   - Check "Apply Modifiers"
   - Check "Compression" (if available)

### Using Online Tools

- [glTF Pipeline](https://github.com/CesiumGS/gltf-pipeline) - Command-line optimizer
- [glTF Report](https://gltf.report/) - Analyze and optimize your model
- [Draco Compression](https://google.github.io/draco/) - Compress geometry

## Testing Your Model

### Before Deploying

1. **Test in glTF Viewer:**
   - Go to [glTF Viewer](https://gltf-viewer.donmccurdy.com/)
   - Drag and drop your `.glb` file
   - Check if it loads correctly

2. **Test Locally:**
   - Place model in this folder as `sculpture.glb`
   - Run local server
   - Open `test.html` in browser
   - Verify model appears

### Common Issues

**Model doesn't appear:**
- Check file name is exactly `sculpture.glb`
- Verify file is in the `models/` folder
- Check browser console for errors

**Model is too big/small:**
- Adjust scale in `index.html` or `test.html`
- Change `scale="1 1 1"` to `scale="2 2 2"` (bigger) or `scale="0.5 0.5 0.5"` (smaller)

**Model is rotated wrong:**
- Adjust rotation in HTML: `rotation="0 90 0"` (rotate 90° on Y axis)
- Or fix rotation in Blender before exporting

**Model has missing textures:**
- Ensure textures are embedded in .glb file
- Re-export with "Embed Textures" option

## Model Orientation

Default orientation when exported:
- **X-axis:** Left/Right (red)
- **Y-axis:** Up/Down (green)  
- **Z-axis:** Forward/Back (blue)

In AR, your model will appear:
- Centered on the marker
- With Y-axis pointing up
- Facing the camera (Z-axis toward viewer)

## Example Models to Try

For testing, you can use simple shapes:

```html
<!-- Replace model with a simple box for testing -->
<a-box position="0 0.5 0" width="0.5" height="1" depth="0.5" color="#667eea"></a-box>
```

---

Once you've added your `sculpture.glb` file here, you're ready to see your 3D model in AR!
