# Small multiples thematic map template

library(ggplot2)
library(sf)

# Required:
# sf object, one facet column, one fill column

plot_small_multiples_map_sf <- function(sf_data, facet_var, fill_var, title = NULL) {
  ggplot(sf_data) +
    geom_sf(aes(fill = .data[[fill_var]]), color = NA) +
    facet_wrap(as.formula(paste("~", facet_var))) +
    theme_void(base_size = 12) +
    labs(title = title, fill = fill_var)
}

