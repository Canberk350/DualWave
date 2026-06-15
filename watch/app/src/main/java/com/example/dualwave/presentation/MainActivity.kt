package com.example.dualwave.presentation

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.runtime.Composable
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.wear.compose.material.MaterialTheme
import androidx.wear.compose.material.Scaffold
import androidx.wear.compose.material.TimeText
import androidx.wear.compose.navigation.SwipeDismissableNavHost
import androidx.wear.compose.navigation.composable
import androidx.wear.compose.navigation.rememberSwipeDismissableNavController
import com.example.dualwave.presentation.screens.*

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        setContent { DualWaveApp() }
    }
}

private data class NavRoute(
    val route: String,
    val title: String
)

private val routes = listOf(
    NavRoute("mode",      "Mode"),
    NavRoute("volume",    "Volume"),
    NavRoute("statistic", "Statistics"),
    NavRoute("location",  "Location"),
    NavRoute("settings",  "Settings")
)

@Composable
fun DualWaveApp() {
    val navController = rememberSwipeDismissableNavController()

    MaterialTheme {
        Scaffold(timeText = { TimeText() }) {
            SwipeDismissableNavHost(
                navController = navController,
                startDestination = "home"
            ) {
                composable("home") {
                    HomeScreen(
                        onNavigateToMode      = { navController.navigate("mode") },
                        onNavigateToVolume    = { navController.navigate("volume") },
                        onNavigateToStatistic = { navController.navigate("statistic") },
                        onNavigateToLocation  = { navController.navigate("location") },
                        onNavigateToSettings  = { navController.navigate("settings") }
                    )
                }

                routes.forEach { (route, title) ->
                    composable(route) {
                        val onBack = { navController.popBackStack(); Unit }
                        when (route) {
                            "mode"      -> ModeScreen(title = title, onBack = onBack)
                            "volume"    -> VolumeScreen(title = title, onBack = onBack)
                            "statistic" -> StatisticScreen(title = title, onBack = onBack)
                            "location"  -> LocationScreen(title = title, onBack = onBack)
                            "settings"  -> SettingScreen(title = title, onBack = onBack)
                        }
                    }
                }
            }
        }
    }
}