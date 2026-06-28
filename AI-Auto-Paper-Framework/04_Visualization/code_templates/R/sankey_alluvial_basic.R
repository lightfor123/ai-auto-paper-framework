# Inspired by R Graph Gallery sankey / alluvial examples

library(ggplot2)
library(ggalluvial)

# Required columns:
# stage1, stage2, value

plot_sankey_alluvial_basic <- function(data, stage1 = "stage1", stage2 = "stage2",
                                       value = "value", title = NULL) {
  plot_data <- data.frame(
    from = data[[stage1]],
    to = data[[stage2]],
    value = data[[value]]
  )

  ggplot(plot_data,
         aes(axis1 = from, axis2 = to, y = value)) +
    geom_alluvium(aes(fill = from), alpha = 0.75) +
    geom_stratum(width = 0.2, fill = "grey90", color = "grey60") +
    geom_text(stat = "stratum", aes(label = after_stat(stratum)), size = 3) +
    scale_x_discrete(limits = c(stage1, stage2), expand = c(.1, .1)) +
    theme_minimal(base_size = 12) +
    labs(title = title, x = NULL, y = value)
}

