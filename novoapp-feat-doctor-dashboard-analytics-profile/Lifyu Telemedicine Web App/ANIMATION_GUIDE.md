# Animation Guide

## Framer Motion Integration

### Installation
Already installed via `motion` package (v12.23.24) which includes `framer-motion`.

### Import Pattern
```tsx
import { motion, AnimatePresence } from "framer-motion";
```

## Animation Patterns Used

### 1. Fade In with Slide
**Use case:** Page headers, cards entering view

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  {/* Content */}
</motion.div>
```

### 2. Scale on Hover
**Use case:** Interactive cards, buttons

```tsx
<motion.div
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
>
  {/* Interactive content */}
</motion.div>
```

### 3. Staggered Children
**Use case:** List items, radio options

```tsx
{items.map((item, index) => (
  <motion.div
    key={index}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
  >
    {item}
  </motion.div>
))}
```

### 4. Continuous Animation
**Use case:** Pulsating indicators, breathing effects

```tsx
<motion.div
  animate={{ scale: [1, 1.2, 1] }}
  transition={{ repeat: Infinity, duration: 2 }}
  className="w-2 h-2 rounded-full bg-green-500"
/>
```

### 5. Step Transitions
**Use case:** Multi-step forms, wizard flows

```tsx
<AnimatePresence mode="wait">
  <motion.div
    key={currentStep}
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.3 }}
  >
    {/* Step content */}
  </motion.div>
</AnimatePresence>
```

### 6. List Enter/Exit
**Use case:** Chat messages, dynamic lists

```tsx
<AnimatePresence mode="popLayout">
  {messages.map((message) => (
    <motion.div
      key={message.id}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
    >
      {message.content}
    </motion.div>
  ))}
</AnimatePresence>
```

## Performance Best Practices

### GPU-Accelerated Properties
✅ Use these for smooth animations:
- `transform` (translateX, translateY, scale, rotate)
- `opacity`

❌ Avoid animating these (causes reflow):
- `width`, `height`
- `top`, `left`, `right`, `bottom`
- `padding`, `margin`

### Timing Functions
```tsx
// Smooth ease-out (default)
transition={{ duration: 0.3, ease: "easeOut" }}

// Spring physics (natural feel)
transition={{ type: "spring", stiffness: 300, damping: 30 }}

// Custom cubic-bezier
transition={{ ease: [0.43, 0.13, 0.23, 0.96] }}
```

### Reduced Motion Support
Framer Motion automatically respects `prefers-reduced-motion`:

```tsx
// Optional: Manually disable animations
import { useReducedMotion } from "framer-motion";

const shouldReduceMotion = useReducedMotion();
const variants = shouldReduceMotion ? disabledVariants : enabledVariants;
```

## Implementation Examples

### ChatPage.tsx Animations

#### Header Animation
```tsx
<motion.div 
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  {/* Header content */}
</motion.div>
```

#### Message List
```tsx
<AnimatePresence mode="popLayout">
  {messages.map((message, index) => (
    <motion.div
      key={message.id}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Message content */}
    </motion.div>
  ))}
</AnimatePresence>
```

### TriagemPage.tsx Animations

#### Step Transition
```tsx
<AnimatePresence mode="wait">
  <motion.div
    key={step}
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.3 }}
  >
    {/* Current step */}
  </motion.div>
</AnimatePresence>
```

#### Result Reveal
```tsx
<motion.div
  initial={{ scale: 0.8, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
  transition={{ delay: 0.2, duration: 0.5 }}
>
  {/* Result content */}
</motion.div>
```

## Animation Timings

### Recommended Durations
- **Micro interactions**: 0.1-0.2s (button press)
- **Standard transitions**: 0.3s (most UI changes)
- **Page transitions**: 0.5s (larger content changes)
- **Attention-grabbing**: 0.8-1.0s (special effects)

### Delay Patterns
```tsx
// Sequential reveals
transition={{ delay: 0.1 }}  // First element
transition={{ delay: 0.2 }}  // Second element
transition={{ delay: 0.3 }}  // Third element

// Staggered lists
transition={{ delay: index * 0.1 }}
```

## Common Pitfalls to Avoid

### 1. Animating Too Many Elements
❌ Bad:
```tsx
{messages.map(msg => (
  <motion.div animate={{ /* complex animation */ }}>
    <motion.div animate={{ /* nested animation */ }}>
      <motion.span animate={{ /* more animation */ }}>
        {/* Too much! */}
      </motion.span>
    </motion.div>
  </motion.div>
))}
```

✅ Good:
```tsx
{messages.map(msg => (
  <motion.div animate={{ opacity: 1 }}>
    {/* Only animate container */}
  </motion.div>
))}
```

### 2. Long Durations
❌ Bad: `transition={{ duration: 2.0 }}` (feels slow)
✅ Good: `transition={{ duration: 0.3 }}` (feels snappy)

### 3. Missing Keys
❌ Bad:
```tsx
<AnimatePresence>
  {items.map((item) => <motion.div>{item}</motion.div>)}
</AnimatePresence>
```

✅ Good:
```tsx
<AnimatePresence>
  {items.map((item) => (
    <motion.div key={item.id}>{item}</motion.div>
  ))}
</AnimatePresence>
```

## Debugging Tips

### Enable Animation Dev Tools
```tsx
import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  onAnimationStart={() => console.log("Animation started")}
  onAnimationComplete={() => console.log("Animation complete")}
>
  {/* Content */}
</motion.div>
```

### Check Performance
Use React DevTools Profiler to measure animation impact:
1. Open React DevTools
2. Go to Profiler tab
3. Record interaction with animations
4. Look for long renders during animation

## Additional Resources

- [Framer Motion Docs](https://www.framer.com/motion/)
- [Animation Examples](https://www.framer.com/motion/examples/)
- [Performance Tips](https://www.framer.com/motion/guide-performance/)
