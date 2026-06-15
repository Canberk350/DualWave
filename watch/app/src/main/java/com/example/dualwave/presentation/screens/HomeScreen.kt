package com.example.dualwave.presentation.screens

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.wear.compose.material.*
import com.example.dualwave.R
import com.example.dualwave.presentation.components.DualWaveButton
import com.example.dualwave.presentation.theme.AccentBorderColor

@Composable
fun HomeScreen(
    onNavigateToMode: () -> Unit,
    onNavigateToVolume: () -> Unit,
    onNavigateToStatistic: () -> Unit,
    onNavigateToLocation: () -> Unit,
    onNavigateToSettings: () -> Unit
) {
    Box(modifier = Modifier.fillMaxSize().background(Color(0xFF0A1020))) {

        ScalingLazyColumn(
            modifier = Modifier.fillMaxSize(),
            autoCentering = null,
            contentPadding = PaddingValues(top = 28.dp, bottom = 32.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            // Header Card
            item {
                Box(
                    modifier = Modifier
                        .width(163.dp)
                        .height(142.dp)
                        .clip(RoundedCornerShape(8.dp))
                        .background(Color(0xFF111111))
                ) {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(110.dp)
                            .align(Alignment.TopCenter),
                        contentAlignment = Alignment.Center
                    ) {
                        Box(
                            modifier = Modifier
                                .size(100.dp)
                                .scale(scaleX = 1.2f, scaleY = 0.8f)
                                .background(
                                    brush = Brush.radialGradient(
                                        colors = listOf(
                                            AccentBorderColor.copy(alpha = 0.4f),
                                            Color.Transparent
                                        )
                                    ),
                                    shape = CircleShape
                                )
                        )

                        Image(
                            painter = painterResource(id = R.drawable.headphone),
                            contentDescription = "Headphone",
                            modifier = Modifier
                                .size(110.dp, 80.dp)
                        )
                    }

                    Column(
                        modifier = Modifier
                            .align(Alignment.BottomStart)
                            .padding(start = 12.dp, bottom = 12.dp)
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Box(
                                modifier = Modifier
                                    .size(8.dp)
                                    .background(AccentBorderColor, CircleShape)
                            )
                            Spacer(modifier = Modifier.width(6.dp))
                            Text(
                                text = "Connected",
                                style = TextStyle(
                                    fontSize = 13.sp,
                                    fontWeight = FontWeight.W400,
                                    color = Color.White
                                )
                            )
                        }

                        Spacer(modifier = Modifier.height(4.dp))

                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Image(
                                painter = painterResource(id = R.drawable.battery_icon),
                                contentDescription = "Battery",
                                modifier = Modifier.size(14.dp)
                            )
                            Spacer(modifier = Modifier.width(6.dp))
                            Text(
                                text = "Battery",
                                style = TextStyle(
                                    fontSize = 13.sp,
                                    fontWeight = FontWeight.W400,
                                    color = Color.White
                                )
                            )
                            Spacer(modifier = Modifier.weight(1f))
                            Text(
                                text = "82%",
                                style = TextStyle(
                                    fontSize = 12.sp,
                                    fontWeight = FontWeight.W400,
                                    color = Color.White
                                ),
                                modifier = Modifier.padding(end = 12.dp)
                            )
                        }
                    }
                }
            }

            item { Spacer(modifier = Modifier.height(12.dp)) }

            // Navigation Buttons
            item {
                DualWaveButton(
                    title = "Mode",
                    subtitle = "Anc",
                    isSelected = false,
                    iconRes = R.drawable.mode_icon,
                    onClick = onNavigateToMode
                )
            }
            item {
                DualWaveButton(
                    title = "Volume",
                    subtitle = "Level 50%",
                    isSelected = false,
                    iconRes = R.drawable.volume_icon,
                    onClick = onNavigateToVolume
                )
            }
            item {
                DualWaveButton(
                    title = "Statistic",
                    subtitle = "Usage info",
                    isSelected = false,
                    iconRes = R.drawable.stat_icon,
                    onClick = onNavigateToStatistic
                )
            }
            item {
                DualWaveButton(
                    title = "Location",
                    subtitle = "Find device",
                    isSelected = false,
                    iconRes = R.drawable.location_icon,
                    onClick = onNavigateToLocation
                )
            }
            item {
                DualWaveButton(
                    title = "Settings",
                    subtitle = "Options",
                    isSelected = false,
                    iconRes = R.drawable.setting_icon,
                    onClick = onNavigateToSettings
                )
            }
        }

        // Pagination Indicator
        Column(
            modifier = Modifier
                .align(Alignment.CenterEnd)
                .padding(end = 8.dp),
            verticalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            repeat(3) {
                Box(
                    modifier = Modifier
                        .size(5.dp)
                        .border(1.5.dp, AccentBorderColor, CircleShape)
                )
            }
        }
    }
}
