# Simple bivariate map template

library(ggplot2)
library(sf)

plot_bivariate_map_sf <- function(sf_data, class_var = "bi_class", title = NULL) {
  ggplot(sf_data) +
    geom_sf(aes(fill = .data[[class_var]]), color = NA) +
    theme_void(base_size = 12) +
    labs(title = title, fill = class_var)
}

