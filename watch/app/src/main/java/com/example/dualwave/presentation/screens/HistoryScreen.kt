package com.example.dualwave.presentation.screens

import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.wear.compose.material.*
import com.example.dualwave.presentation.components.DualWaveButton

@Composable
fun HistoryScreen() {
    Column(
        modifier = Modifier.fillMaxSize(),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        Text(text = "History", color = androidx.compose.ui.graphics.Color.White)
        DualWaveButton(
            title = "Last Session",
            subtitle = "2 Hours ago",
            isSelected = false,
            onClick = { }
        )
    }
}
