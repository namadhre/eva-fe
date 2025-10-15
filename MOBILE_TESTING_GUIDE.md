# Mobile Testing Guide

## Quick Start Testing

### 1. Open in Browser
```
http://localhost:5173
```

### 2. Enable Mobile View (Chrome)
1. Press `F12` to open DevTools
2. Press `Ctrl+Shift+M` (or click device icon)
3. Select a device from dropdown or enter custom dimensions

### 3. Test These Sizes

#### iPhone SE (375px × 667px)
- Smallest common iPhone
- Tests minimum width handling

#### iPhone 12/13 (390px × 844px)
- Most common current iPhone
- Standard mobile experience

#### iPhone 14 Pro Max (430px × 932px)
- Large iPhone
- Tests maximum mobile width

#### Custom: 360px × 640px
- Common Android size
- Tests narrow screens

## What to Look For

### ✅ Header (Top)
- [ ] EVA logo visible (40px)
- [ ] "Patient Portal" title visible
- [ ] Notification bell with badge
- [ ] User initials (SJ)
- [ ] No horizontal overflow

### ✅ Content Area (Middle)
- [ ] "Hi, Sarah! 👋" greeting visible
- [ ] Date displayed on right
- [ ] Health Score card (85/100)
- [ ] HeadsUp Health card
- [ ] My Cases card (1)
- [ ] Vital Stats in 2 columns (5 cards)
- [ ] Quick Actions (3 buttons)
- [ ] Upcoming Appointments (2 cards)
- [ ] Smooth scrolling
- [ ] No content cut off at bottom

### ✅ Bottom Navigation (Fixed)
- [ ] 5 icons visible: 🏠 📋 📅 📦 💪
- [ ] Dashboard icon has dark background (active)
- [ ] Icons evenly spaced
- [ ] Always visible when scrolling
- [ ] 60px height
- [ ] Shadow visible at top

## Common Issues & Fixes

### Issue: Bottom nav not visible
**Check:** Scroll to very bottom - it should always be there
**Fix:** Already applied in Sidebar.css (z-index: 1000)

### Issue: Content hidden behind bottom nav
**Check:** Scroll to bottom - last card should have space below
**Fix:** Already applied (80px padding-bottom)

### Issue: Horizontal scrolling
**Check:** Swipe left/right - should not scroll horizontally
**Fix:** Already applied (overflow-x: hidden)

### Issue: Text too small
**Check:** Can you read all text comfortably?
**Fix:** Already applied (minimum 0.75rem)

### Issue: Cards too cramped
**Check:** Is there breathing room between cards?
**Fix:** Already applied (1rem gaps)

## Interactive Testing

### Test Bottom Navigation
1. Tap each icon
2. Active state should change (dark background)
3. Icons should be easy to tap

### Test Scrolling
1. Scroll down slowly
2. Header should stay at top
3. Bottom nav should stay at bottom
4. Content should scroll smoothly

### Test Cards
1. Tap "Join" buttons on appointments
2. Tap quick action buttons
3. All should respond to touch

### Test Orientation
1. Rotate device to landscape
2. Layout should still work
3. Rotate back to portrait

## Performance Check

### Smooth Scrolling
- [ ] No lag when scrolling
- [ ] No jittery animations
- [ ] Smooth transitions

### Fast Loading
- [ ] Page loads quickly
- [ ] No layout shifts
- [ ] Icons appear immediately

### Touch Response
- [ ] Buttons respond instantly
- [ ] No delay in interactions
- [ ] No accidental taps

## Comparison: Desktop vs Mobile

### Desktop (>968px)
```
┌────────┬──────────────────┐
│        │                  │
│ Side   │    Dashboard     │
│ bar    │    Content       │
│        │                  │
└────────┴──────────────────┘
```

### Tablet (481-968px)
```
┌───┬─────────────────────┐
│ I │                     │
│ c │    Dashboard        │
│ o │    Content          │
│ n │                     │
└───┴─────────────────────┘
```

### Mobile (≤480px)
```
┌──────────────────────────┐
│        Header            │
├──────────────────────────┤
│                          │
│      Dashboard           │
│      Content             │
│      (Scrollable)        │
│                          │
├──────────────────────────┤
│   [🏠][📋][📅][📦][💪]  │
└──────────────────────────┘
```

## Screenshot Checklist

Take screenshots at these breakpoints:
- [ ] 375px (iPhone SE)
- [ ] 390px (iPhone 12)
- [ ] 430px (iPhone 14 Pro Max)
- [ ] 768px (iPad Portrait)
- [ ] 1024px (iPad Landscape)
- [ ] 1920px (Desktop)

## Accessibility Testing

### Touch Targets
- [ ] All buttons at least 44×44px
- [ ] Easy to tap without mistakes
- [ ] Adequate spacing between tappable elements

### Readability
- [ ] All text readable without zooming
- [ ] Good contrast ratios
- [ ] No text cut off

### Navigation
- [ ] Can access all features
- [ ] Bottom nav always reachable
- [ ] No dead zones

## Browser Testing

Test in these mobile browsers:
- [ ] Safari (iOS)
- [ ] Chrome (Android)
- [ ] Firefox (Mobile)
- [ ] Samsung Internet

## Final Checklist

Before considering mobile complete:
- [ ] No horizontal scrolling
- [ ] No content cut off
- [ ] Bottom nav always visible
- [ ] Header stays at top
- [ ] All cards display properly
- [ ] Text is readable
- [ ] Buttons are tappable
- [ ] Smooth scrolling works
- [ ] No layout breaks
- [ ] Looks professional

## Success Criteria

✅ **Mobile view is successful when:**
1. All content is accessible
2. Navigation is intuitive
3. No horizontal scrolling
4. Touch targets are adequate
5. Performance is smooth
6. Layout looks professional
7. User can complete all tasks

## Need Help?

### Common DevTools Commands
- `Ctrl+Shift+M` - Toggle device toolbar
- `Ctrl+Shift+C` - Inspect element
- `Ctrl+Shift+I` - Open DevTools
- `F5` - Refresh page
- `Ctrl+F5` - Hard refresh

### Useful DevTools Features
1. **Network throttling** - Test on slow connections
2. **Device pixel ratio** - Test retina displays
3. **Touch simulation** - Test touch interactions
4. **Responsive ruler** - See exact dimensions

---

**Happy Testing! 📱**
