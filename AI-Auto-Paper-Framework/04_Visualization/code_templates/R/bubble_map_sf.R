# Bubble map template using sf coordinates

library(ggplot2)
library(sf)

plot_bubble_map_sf <- function(background_sf, points_df, lon = "lon", lat = "lat",
                               size_var = "size_var", title = NULL) {
  ggplot() +
    geom_sf(data = background_sf, fill = "grey95", color = "white", linewidth = 0.1) +
    geom_point(
      data = points_df,
      aes(x = .data[[lon]], y = .data[[lat]], size = .data[[size_var]]),
      color = "#2b8cbe",
      alpha = 0.55
    ) +
    theme_void(base_size = 12) +
    labs(title = title, size = size_var)
}

