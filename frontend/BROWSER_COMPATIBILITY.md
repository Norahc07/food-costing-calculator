# Browser Compatibility Guide

## Supported Browsers

The Food Costing Calculator application is designed to work with modern browsers. The following browsers are officially supported:

### Desktop Browsers
- **Google Chrome** 90+ ✅
- **Mozilla Firefox** 88+ ✅
- **Microsoft Edge** 90+ ✅
- **Apple Safari** 14+ ✅
- **Opera** 76+ ✅

### Mobile Browsers
- **Chrome Mobile** (Android) ✅
- **Safari Mobile** (iOS 14+) ✅
- **Samsung Internet** 14+ ✅
- **Firefox Mobile** (Android) ✅

## Not Supported
- ❌ Internet Explorer 11 and below
- ❌ Very old browser versions (< 2019)

## Features by Browser

### All Supported Browsers
- ✅ Full application functionality
- ✅ Firebase Firestore database
- ✅ Responsive design
- ✅ Form inputs and calculations
- ✅ CRUD operations

### PWA Features (Progressive Web App)
- ✅ **Chrome/Edge**: Full PWA support including install prompt
- ✅ **Firefox**: Full PWA support
- ✅ **Safari (iOS 14.3+)**: PWA support with limitations
- ⚠️ **Safari (iOS < 14.3)**: Limited PWA support

### Service Worker
- ✅ **Chrome/Edge**: Full support
- ✅ **Firefox**: Full support
- ✅ **Safari (iOS 11.3+)**: Supported
- ⚠️ **Safari (iOS < 11.3)**: Not supported

## Browser-Specific Notes

### Chrome/Edge
- Best performance and feature support
- Full PWA capabilities
- Recommended for development

### Firefox
- Excellent support for all features
- Good developer tools
- Full PWA support

### Safari
- Good support on macOS and iOS 14+
- Some CSS features may render slightly differently
- PWA features work but with some limitations on older iOS versions

### Mobile Browsers
- All features work on mobile
- Touch interactions are optimized
- Responsive design adapts to screen sizes

## Troubleshooting

### If the app doesn't load:
1. **Check browser version**: Update to the latest version
2. **Enable JavaScript**: Ensure JavaScript is enabled
3. **Clear cache**: Clear browser cache and reload
4. **Check console**: Open browser console (F12) for error messages

### If PWA doesn't install:
1. **Check browser support**: Ensure you're using a supported browser
2. **HTTPS required**: PWA requires HTTPS (or localhost for development)
3. **Service Worker**: Check if Service Workers are enabled in browser settings

### If Firebase doesn't connect:
1. **Check internet connection**: Firebase requires internet access
2. **Check browser console**: Look for Firebase connection errors
3. **Firewall/Ad blockers**: Some ad blockers may block Firebase connections
4. **CORS issues**: Ensure Firebase is properly configured

## Testing Checklist

Before deploying, test on:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Chrome Mobile (Android)
- [ ] Safari Mobile (iOS)

## Performance Notes

- **Chrome/Edge**: Fastest performance
- **Firefox**: Very good performance
- **Safari**: Good performance, may be slightly slower on older devices
- **Mobile**: Performance optimized for mobile devices

## Getting Help

If you encounter browser-specific issues:
1. Check the browser console for errors
2. Verify your browser version meets requirements
3. Try clearing cache and cookies
4. Test in an incognito/private window
5. Update your browser to the latest version

