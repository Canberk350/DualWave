package com.example.dualwave.presentation.screens

import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.wear.compose.material.*
import com.example.dualwave.R
import com.example.dualwave.presentation.ScreenScaffold

@Composable
fun StatisticScreen(title: String, onBack: () -> Unit) {
    ScreenScaffold(title = title, onBack = onBack) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(top = 52.dp, start = 10.dp, end = 10.dp, bottom = 6.dp),
            horizontalAlignment = Alignment.Start,
            verticalArrangement = Arrangement.spacedBy(2.dp)
        ) {
            // "Today" label
            Text(
                text = "Today",
                color = Color.White.copy(alpha = 0.6f),
                fontSize = 11.sp,
                style = MaterialTheme.typography.caption2
            )

            // Big time stat
            Text(
                text = "2h 15m",
                color = Color.White,
                fontSize = 30.sp,
                style = MaterialTheme.typography.display2
            )

            Spacer(modifier = Modifier.height(8.dp))

            // Chart image — no wrapper tint, image carries its own styling
            Image(
                painter = painterResource(id = R.drawable.stat_picture),
                contentDescription = "Listening stats chart",
                modifier = Modifier
                    .fillMaxWidth()
                    .height(95.dp)
            )
        }
    }
}