package com.example.dualwave.presentation

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.unit.dp
import androidx.wear.compose.material.MaterialTheme
import androidx.wear.compose.material.Text
import com.example.dualwave.R
import com.example.dualwave.presentation.theme.BackgroundColor

private val TitleColor = Color(0xFF3CF2D2)

@Composable
fun ScreenScaffold(
    title: String,
    onBack: () -> Unit,
    content: @Composable BoxScope.() -> Unit
) {
    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(BackgroundColor)
    ) {
        content()

        // Top bar — always on top via ordering
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 18.dp, start = 10.dp, end = 10.dp)
                .height(30.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(30.dp)
                    .align(Alignment.CenterStart)
                    .clickable { onBack() }
                    .padding(4.dp)
            ) {
                Image(
                    painter = painterResource(id = R.drawable.return_icon),
                    contentDescription = "Back",
                    modifier = Modifier.fillMaxSize()
                )
            }

            Text(
                text = title,
                color = TitleColor,
                style = MaterialTheme.typography.caption1,
                modifier = Modifier.align(Alignment.Center)
            )
        }
    }
}