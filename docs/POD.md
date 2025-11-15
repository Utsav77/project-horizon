# Performance Optimizations

## Bundle Size

- **Initial**: 250 KB (gzipped)
- **Optimized**: 180 KB (gzipped)

### Techniques Applied:

1. Tree-shaking ECharts (saved 40 KB)
2. Code splitting by route (saved 30 KB)
3. Lazy loading components

## Runtime Performance

- **FPS**: Consistent 60 FPS with 10+ active charts
- **Memory**: Stable at ~50 MB with history capping
- **WebSocket**: Sub-50ms latency

### Techniques:

1. Sliding window for chart data
2. Debounced chart updates
3. Virtual scrolling for large lists
