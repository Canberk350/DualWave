import React, { useRef, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  PanResponder,
  Dimensions
} from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Line } from 'react-native-svg';
import { colors } from '../theme/theme';

const { width: screenWidth } = Dimensions.get('window');

// Custom DualWave brand icon for the knob center
const DualWaveIcon = () => (
  <Svg width={12} height={12} viewBox="0 0 12 12" fill="none">
    {/* Dual wave graphic representation */}
    <Path
      d="M1.5 6C3 3 4.5 9 6 6C7.5 3 9 9 10.5 6"
      stroke={colors.teal}
      strokeWidth={1.5}
      strokeLinecap="round"
    />
    <Path
      d="M1.5 8C3 5 4.5 11 6 8C7.5 5 9 11 10.5 8"
      stroke={colors.teal}
      strokeWidth={1.5}
      strokeLinecap="round"
      opacity={0.5}
    />
  </Svg>
);

export default function InteractiveEqualizer({ values, onChange }) {
  // Local state to track band values in real-time during drags for 60 FPS performance
  const [localValues, setLocalValues] = React.useState(values);

  // Sync with parent values when active profile changes
  React.useEffect(() => {
    setLocalValues(values);
  }, [values]);

  const latestLocalValues = useRef(localValues);
  latestLocalValues.current = localValues;

  // Dimensions constants
  const containerWidth = 336;
  const containerHeight = 220;
  
  const graphHeight = 150; // The vertical height of the active slider range
  const paddingTop = 20;   // Margin from top of SVG container
  const paddingBottom = 150; // Padding bottom matches graphHeight (Y = 150 is the bottom of track)
  
  // Left margin for showing Y axis labels, right margin for spacing
  const leftMargin = 32;
  const rightMargin = 16;
  const graphWidth = containerWidth - leftMargin - rightMargin;
  
  // Calculate X coordinates for the 8 bands
  const bandXCoords = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => {
      return leftMargin + i * (graphWidth / 7);
    });
  }, [leftMargin, graphWidth]);

  // Frequency labels corresponding to the 8 bands
  const frequencies = ['32', '64', '125', '250', '1K', '2K', '4K', '15K'];

  // Map slider value (0 to 100) to Y coordinate (paddingTop to paddingTop + graphHeight)
  // Value 100 -> Y = paddingTop (top, e.g. 20)
  // Value 0 -> Y = paddingBottom (bottom, e.g. 150)
  const getYForValue = (val) => {
    const minVal = 0;
    const maxVal = 100;
    const range = paddingBottom - paddingTop;
    return paddingBottom - ((val - minVal) / (maxVal - minVal)) * range;
  };

  // Map Y coordinate (paddingTop to paddingBottom) to slider value (0 to 100)
  const getValueForY = (y) => {
    const range = paddingBottom - paddingTop;
    const clampedY = Math.max(paddingTop, Math.min(paddingBottom, y));
    return ((paddingBottom - clampedY) / range) * 100;
  };

  // Current Y coordinates for all 8 bands
  const bandYCoords = useMemo(() => {
    return localValues.map(val => getYForValue(val));
  }, [localValues]);

  // Coordinates of control points for drawing the curve
  const points = useMemo(() => {
    return bandXCoords.map((x, i) => ({ x, y: bandYCoords[i] }));
  }, [bandXCoords, bandYCoords]);

  // Generate straight line SVG path connecting all points (linear interpolation)
  const curvePath = useMemo(() => {
    if (points.length === 0) return '';
    let path = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      path += ` L ${points[i].x} ${points[i].y}`;
    }
    return path;
  }, [points]);

  // Generate SVG path for the filled gradient area under the line
  const fillPath = useMemo(() => {
    if (points.length === 0) return '';
    const startX = points[0].x;
    const endX = points[points.length - 1].x;
    
    // Begin at bottom-left of the chart grid
    let path = `M ${startX} ${paddingBottom}`;
    // Go through all points
    for (let i = 0; i < points.length; i++) {
      path += ` L ${points[i].x} ${points[i].y}`;
    }
    // Go down to bottom-right and close
    path += ` L ${endX} ${paddingBottom} Z`;
    
    return path;
  }, [points, paddingBottom]);

  const startValues = useRef([]);

  // Create PanResponders for each of the 8 bands
  const panResponders = useRef([]);
  if (panResponders.current.length === 0) {
    panResponders.current = Array.from({ length: 8 }, (_, i) =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: () => {
          startValues.current[i] = latestLocalValues.current[i];
        },
        onPanResponderMove: (evt, gestureState) => {
          const startVal = startValues.current[i];
          const delta = -(gestureState.dy / 130) * 100;
          const newVal = Math.max(0, Math.min(100, startVal + delta));
          
          // Update local state instantly for smooth rendering
          setLocalValues(prev => {
            const next = [...prev];
            next[i] = Math.round(newVal);
            return next;
          });
        },
        onPanResponderRelease: () => {
          // Send the final value to parent component to update state (and active profile card visualizer)
          if (onChange) {
            onChange(i, latestLocalValues.current[i]);
          }
        }
      })
    );
  }

  return (
    <View style={styles.container}>
      {/* SVG Canvas for background grid, spline curve, and gradient fill */}
      <View style={styles.svgWrapper}>
        <Svg width={containerWidth} height={containerHeight}>
          <Defs>
            {/* Soft cyan gradient fading to transparent vertically */}
            <LinearGradient id="cyanFade" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor={colors.teal} stopOpacity="0.45" />
              <Stop offset="100%" stopColor={colors.teal} stopOpacity="0.0" />
            </LinearGradient>
          </Defs>

          {/* Horizontal Reference Grid Lines */}
          {/* +6 dB line */}
          <Line
            x1={leftMargin}
            y1={20}
            x2={containerWidth - rightMargin}
            y2={20}
            stroke="#E4E7EC"
            strokeWidth={1}
            strokeDasharray="4, 4"
          />
          {/* 0 dB line */}
          <Line
            x1={leftMargin}
            y1={85}
            x2={containerWidth - rightMargin}
            y2={85}
            stroke="#E4E7EC"
            strokeWidth={1}
            strokeDasharray="4, 4"
          />
          {/* -6 dB line */}
          <Line
            x1={leftMargin}
            y1={150}
            x2={containerWidth - rightMargin}
            y2={150}
            stroke="#E4E7EC"
            strokeWidth={1}
            strokeDasharray="4, 4"
          />

          {/* Vertical Grid Lines for each band */}
          {bandXCoords.map((x, idx) => (
            <Line
              key={`vline-${idx}`}
              x1={x}
              y1={20}
              x2={x}
              y2={150}
              stroke="#E4E7EC"
              strokeWidth={1}
              strokeDasharray="3, 3"
            />
          ))}

          {/* Faded Gradient Fill below the curve */}
          <Path d={fillPath} fill="url(#cyanFade)" />

          {/* Spline curve stroke */}
          {/* Outer glowing path */}
          <Path
            d={curvePath}
            fill="none"
            stroke={colors.teal}
            strokeWidth={5}
            opacity={0.3}
            strokeLinecap="round"
          />
          {/* Inner solid path */}
          <Path
            d={curvePath}
            fill="none"
            stroke={colors.teal}
            strokeWidth={2.5}
            strokeLinecap="round"
          />
        </Svg>
      </View>

      {/* Y Axis Reference Labels (Left side) */}
      <View style={styles.yLabelsContainer}>
        <Text style={[styles.yLabelText, { top: 12 }]}>+6</Text>
        <Text style={[styles.yLabelText, { top: 77 }]}>0</Text>
        <Text style={[styles.yLabelText, { top: 142 }]}>-6</Text>
      </View>

      {/* Frequency Labels (Bottom side) */}
      <View style={styles.xLabelsContainer}>
        {frequencies.map((freq, idx) => {
          const x = bandXCoords[idx];
          return (
            <Text
              key={`freq-${idx}`}
              style={[
                styles.xLabelText,
                { left: x - 15 } // Offset half width of text container (30px width)
              ]}
            >
              {freq}
            </Text>
          );
        })}
      </View>

      {/* Interactive Columns & Knobs overlay */}
      {bandXCoords.map((x, idx) => {
        const y = bandYCoords[idx];
        const knobSize = 26;
        
        return (
          <View
            key={`col-${idx}`}
            style={[
              styles.touchColumn,
              {
                left: x - 20, // 40px width centered on band X coordinate
                width: 40,
                top: 0,
                height: 170
              }
            ]}
            {...panResponders.current[idx].panHandlers}
          >
            {/* Visual Knob representation */}
            <View
              style={[
                styles.knob,
                {
                  width: knobSize,
                  height: knobSize,
                  borderRadius: knobSize / 2,
                  left: 20 - knobSize / 2, // Centered inside 40px width column
                  top: y - knobSize / 2 // Centered vertically on y coordinate
                }
              ]}
            >
              <DualWaveIcon />
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 336,
    height: 220,
    alignSelf: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.65)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    position: 'relative',
    marginBottom: 25,
    shadowColor: 'rgba(0, 0, 0, 0.02)',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 2,
  },
  svgWrapper: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: '100%',
    height: '100%',
  },
  yLabelsContainer: {
    position: 'absolute',
    left: 8,
    top: 0,
    bottom: 50,
    width: 25,
  },
  yLabelText: {
    position: 'absolute',
    width: '100%',
    fontFamily: 'Inter',
    fontSize: 9,
    fontWeight: '500',
    color: colors.textLight,
    textAlign: 'right',
  },
  xLabelsContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 12,
    height: 20,
  },
  xLabelText: {
    position: 'absolute',
    width: 30,
    textAlign: 'center',
    fontFamily: 'Inter',
    fontSize: 9,
    fontWeight: '500',
    color: colors.textLight,
  },
  touchColumn: {
    position: 'absolute',
    backgroundColor: 'transparent',
    zIndex: 10,
  },
  knob: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    borderWidth: 0.5,
    borderColor: '#E4E7EC',
    justifyContent: 'center',
    alignItems: 'center',
    // Premium drop shadow
    shadowColor: colors.teal,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 5,
    elevation: 4,
  }
});
