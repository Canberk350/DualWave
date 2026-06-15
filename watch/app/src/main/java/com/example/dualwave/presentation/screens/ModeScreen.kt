package com.example.dualwave.presentation.screens

import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.unit.dp
import androidx.wear.compose.material.*
import androidx.compose.ui.Modifier
import com.example.dualwave.R
import com.example.dualwave.presentation.ScreenScaffold
import com.example.dualwave.presentation.components.DualWaveButton

@Composable
fun ModeScreen(title: String, onBack: () -> Unit) {
    var selectedMode by remember { mutableStateOf("ANC") }

    ScreenScaffold(title = title, onBack = onBack) {
        ScalingLazyColumn(
            modifier = Modifier.fillMaxSize(),
            autoCentering = AutoCenteringParams(itemIndex = 1),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            item { Spacer(modifier = Modifier.height(45.dp)) }
            item {
                DualWaveButton(
                    title = "Anc Open",
                    subtitle = "Active Noise Cancellation",
                    isSelected = selectedMode == "ANC",
                    iconRes = R.drawable.mode_icon,
                    onClick = { selectedMode = "ANC" }
                )
            }
            item {
                DualWaveButton(
                    title = "Transparency",
                    subtitle = "Hear Surroundings",
                    isSelected = selectedMode == "Transparency",
                    iconRes = R.drawable.transparency_icon,
                    onClick = { selectedMode = "Transparency" }
                )
            }
        }
    }
}