# Correlation heatmap template

library(ggplot2)
library(reshape2)

plot_correlation_heatmap <- function(cor_matrix, title = NULL) {
  long_df <- reshape2::melt(cor_matrix)

  ggplot(long_df, aes(x = Var1, y = Var2, fill = value)) +
    geom_tile() +
    scale_fill_gradient2(low = "#2166ac", mid = "white", high = "#b2182b", midpoint = 0) +
    theme_minimal(base_size = 12) +
    theme(axis.text.x = element_text(angle = 45, hjust = 1)) +
    labs(title = title, x = NULL, y = NULL, fill = "Correlation")
}

