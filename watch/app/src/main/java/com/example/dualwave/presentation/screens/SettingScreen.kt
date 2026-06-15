package com.example.dualwave.presentation.screens

import androidx.compose.foundation.layout.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.wear.compose.material.*
import com.example.dualwave.R
import com.example.dualwave.presentation.ScreenScaffold
import com.example.dualwave.presentation.components.DualWaveButton

@Composable
fun SettingScreen(title: String, onBack: () -> Unit) {
    ScreenScaffold(title = title, onBack = onBack) {
        ScalingLazyColumn(
            modifier = Modifier.fillMaxSize(),
            autoCentering = AutoCenteringParams(itemIndex = 1),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            item { Spacer(modifier = Modifier.height(45.dp)) }
            item {
                DualWaveButton(
                    title = "Theme",
                    subtitle = "Dark Mode",
                    isSelected = true,
                    iconRes = R.drawable.setting_icon,
                    onClick = { }
                )
            }
            item {
                DualWaveButton(
                    title = "Device Info",
                    subtitle = "DualWave v1.0",
                    isSelected = false,
                    iconRes = R.drawable.setting_icon,
                    onClick = { }
                )
            }
        }
    }
}