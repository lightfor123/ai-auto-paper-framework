# Treemap template

library(ggplot2)
library(treemapify)

plot_treemap_basic <- function(data, label = "label", value = "value", title = NULL) {
  ggplot(data, aes(area = .data[[value]], fill = .data[[label]], label = .data[[label]])) +
    geom_treemap() +
    geom_treemap_text(colour = "white", place = "centre", reflow = TRUE) +
    theme(legend.position = "none") +
    labs(title = title)
}

