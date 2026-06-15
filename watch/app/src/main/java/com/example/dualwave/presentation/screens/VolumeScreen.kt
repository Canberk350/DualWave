package com.example.dualwave.presentation.screens

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.wear.compose.material.MaterialTheme
import androidx.wear.compose.material.Text
import com.example.dualwave.presentation.ScreenScaffold
import com.example.dualwave.presentation.theme.BackgroundColor
import kotlin.math.*

private val AccentColor = Color(0xFF3CF2D2)
private const val START_ANGLE = 162f
private const val SWEEP_ANGLE = 216f

@Composable
fun VolumeScreen(title: String, onBack: () -> Unit) {
    var volume by remember { mutableStateOf(50f) }

    ScreenScaffold(title = title, onBack = onBack) {
        // Arc slider drawn first (bottom layer)
        ArcVolumeSlider(
            volume = volume,
            onVolumeChange = { volume = it },
            modifier = Modifier.fillMaxSize()
        )

        // Volume number — shifted down to sit in the arc bowl
        Column(
            modifier = Modifier
                .align(Alignment.Center)
                .offset(y = 30.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text(
                text = "${volume.toInt()}",
                color = AccentColor,
                fontSize = 36.sp,
                style = MaterialTheme.typography.display2
            )
            Text(
                text = "VOL",
                color = AccentColor.copy(alpha = 0.6f),
                fontSize = 10.sp,
                letterSpacing = 2.sp,
                style = MaterialTheme.typography.caption2
            )
        }
    }
}

@Composable
private fun ArcVolumeSlider(
    volume: Float,
    onVolumeChange: (Float) -> Unit,
    modifier: Modifier = Modifier
) {
    Canvas(
        modifier = modifier.pointerInput(Unit) {
            detectDragGestures(
                onDragStart = { offset -> handleTouch(offset, size, onVolumeChange) },
                onDrag = { change, _ -> handleTouch(change.position, size, onVolumeChange) }
            )
        }
    ) {
        val radius = size.minDimension / 2f * 0.72f
        val cx = size.width / 2f
        val cy = size.height / 2f + 60f

        drawArc(
            color = Color(0xFF1A2A40),
            startAngle = START_ANGLE,
            sweepAngle = SWEEP_ANGLE,
            useCenter = false,
            topLeft = Offset(cx - radius, cy - radius),
            size = Size(radius * 2, radius * 2),
            style = Stroke(width = 18f, cap = StrokeCap.Round)
        )

        val fillSweep = (volume / 100f) * SWEEP_ANGLE
        if (fillSweep > 0f) {
            drawArc(
                color = AccentColor,
                startAngle = START_ANGLE,
                sweepAngle = fillSweep,
                useCenter = false,
                topLeft = Offset(cx - radius, cy - radius),
                size = Size(radius * 2, radius * 2),
                style = Stroke(width = 18f, cap = StrokeCap.Round)
            )
        }

        val thumbAngleRad = Math.toRadians((START_ANGLE + fillSweep).toDouble())
        val thumbX = cx + radius * cos(thumbAngleRad).toFloat()
        val thumbY = cy + radius * sin(thumbAngleRad).toFloat()

        drawCircle(color = AccentColor, radius = 14f, center = Offset(thumbX, thumbY))
        drawCircle(color = BackgroundColor, radius = 9f, center = Offset(thumbX, thumbY))
    }
}

private fun handleTouch(
    offset: Offset,
    size: androidx.compose.ui.unit.IntSize,
    onVolumeChange: (Float) -> Unit
) {
    val cx = size.width / 2f
    val cy = size.height / 2f + 60f
    var angleDeg = Math.toDegrees(
        atan2((offset.y - cy).toDouble(), (offset.x - cx).toDouble())
    ).toFloat()
    if (angleDeg < 0) angleDeg += 360f

    var relative = angleDeg - START_ANGLE
    if (relative < 0) relative += 360f
    if (relative > SWEEP_ANGLE) {
        relative = if (relative < SWEEP_ANGLE + (360f - SWEEP_ANGLE) / 2f) SWEEP_ANGLE else 0f
    }

    onVolumeChange((relative / SWEEP_ANGLE * 100f).coerceIn(0f, 100f))
}