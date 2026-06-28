# Choropleth map template using sf

library(ggplot2)
library(sf)

# Required:
# sf object with one numeric column to fill

plot_choropleth_sf <- function(sf_data, fill_var, title = NULL, palette = "viridis") {
  ggplot(sf_data) +
    geom_sf(aes(fill = .data[[fill_var]]), color = NA) +
    theme_void(base_size = 12) +
    labs(title = title, fill = fill_var)
}

