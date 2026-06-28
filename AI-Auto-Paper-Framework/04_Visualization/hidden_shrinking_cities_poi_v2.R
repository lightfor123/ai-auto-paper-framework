library(ggplot2)
library(dplyr)
library(readr)
library(patchwork)
library(ggrepel)
library(scales)

root <- normalizePath(getwd(), winslash = "/", mustWork = TRUE)
out_dir <- file.path(root, "hidden_shrinking_figure_output")
dir.create(out_dir, showWarnings = FALSE, recursive = TRUE)

city_coords <- read_csv(file.path(root, "china_city_map_coords_ascii.csv"), show_col_types = FALSE)
ninedash <- read_csv(file.path(root, "china_ninedash_coords.csv"), show_col_types = FALSE)
city_type <- read_csv(file.path(root, "city_type_map.csv"), show_col_types = FALSE)
b1_metrics <- read_csv(file.path(root, "b1_city_metrics_v2.csv"), show_col_types = FALSE)
heat_df <- read_csv(file.path(root, "b1_dilution_heatmap_v2.csv"), show_col_types = FALSE)

city_map <- city_coords %>%
  left_join(city_type, by = c("city_code_map" = "city_code"))

risk_map <- city_coords %>%
  left_join(
    b1_metrics %>%
      transmute(code, name, risk_code, risk_label, eps, gaia_pct, d_pct),
    by = c("city_code_map" = "code")
  )

label_codes <- c(510500, 511500, 520200, 511600, 520400, 653100)
label_df <- city_coords %>%
  group_by(city_code_map, city_name_map) %>%
  summarise(x = mean(x), y = mean(y), .groups = "drop") %>%
  rename(code = city_code_map, label_name = city_name_map) %>%
  inner_join(
    b1_metrics %>% select(code, risk_label, eps, gaia_pct, d_pct),
    by = "code"
  ) %>%
  filter(code %in% label_codes)

b1_scatter <- b1_metrics %>%
  mutate(
    risk_label = factor(risk_label, levels = c("Follow-up", "Lagging", "Dilution"))
  )

heat_long <- heat_df %>%
  transmute(
    name,
    eps,
    `POI density` = d_pct,
    `Commercial` = commerce_pct,
    `Public service` = public_service_pct,
    `Education-healthcare` = edu_pct,
    `Leisure` = leisure_pct,
    `Service radius` = public_service_radius_pct
  ) %>%
  tidyr::pivot_longer(
    cols = -c(name, eps),
    names_to = "metric",
    values_to = "value"
  ) %>%
  mutate(
    name = factor(name, levels = rev(unique(heat_df$name))),
    metric = factor(
      metric,
      levels = c("POI density", "Commercial", "Public service", "Education-healthcare", "Leisure", "Service radius")
    )
  )

group_cols <- c(
  "Growth" = "#86ABC0",
  "B1 hidden shrinkage" = "#CF6675",
  "Shrinkage" = "#E0AE47"
)

risk_cols <- c(
  "Follow-up" = "#B7CFC0",
  "Lagging" = "#F2C56E",
  "Dilution" = "#CB6673"
)

theme_map <- function() {
  theme_void(base_family = "Arial") +
    theme(
      legend.position = "bottom",
      legend.title = element_blank(),
      legend.text = element_text(size = 8.8),
      plot.title = element_text(size = 12, face = "bold", hjust = 0),
      plot.subtitle = element_text(size = 9, hjust = 0),
      plot.margin = margin(6, 6, 6, 6)
    )
}

theme_chart <- function() {
  theme_classic(base_family = "Arial", base_size = 10) +
    theme(
      legend.position = "bottom",
      legend.title = element_blank(),
      legend.text = element_text(size = 8.5),
      axis.line = element_line(linewidth = 0.45, colour = "black"),
      axis.ticks = element_line(linewidth = 0.4, colour = "black"),
      plot.title = element_text(size = 12, face = "bold", hjust = 0),
      plot.subtitle = element_text(size = 9, hjust = 0),
      plot.margin = margin(8, 8, 8, 8)
    )
}

panel_a <- ggplot() +
  geom_polygon(
    data = city_map,
    aes(x = x, y = y, group = feature_id, fill = group_label),
    colour = "white",
    linewidth = 0.08
  ) +
  geom_path(
    data = ninedash,
    aes(x = x, y = y, group = part_id),
    linewidth = 0.28,
    colour = "grey25"
  ) +
  coord_equal() +
  scale_fill_manual(values = group_cols, na.value = "grey93") +
  labs(
    title = "a  National context of hidden shrinking cities",
    subtitle = "B1 cities are embedded within a broader national geography of growth and shrinkage."
  ) +
  theme_map() +
  theme(legend.position = "none")

panel_b <- ggplot() +
  geom_polygon(
    data = risk_map %>% filter(is.na(risk_label)),
    aes(x = x, y = y, group = feature_id),
    fill = "grey93",
    colour = "white",
    linewidth = 0.08
  ) +
  geom_polygon(
    data = risk_map %>% filter(!is.na(risk_label)),
    aes(x = x, y = y, group = feature_id, fill = risk_label),
    colour = "white",
    linewidth = 0.08
  ) +
  geom_path(
    data = ninedash,
    aes(x = x, y = y, group = part_id),
    linewidth = 0.28,
    colour = "grey25"
  ) +
  geom_label_repel(
    data = label_df,
    aes(x = x, y = y, label = label_name),
    family = "Arial",
    size = 2.6,
    label.size = 0.15,
    fill = alpha("white", 0.86),
    box.padding = 0.18,
    point.padding = 0.1,
    segment.size = 0.25,
    min.segment.length = 0
  ) +
  coord_equal() +
  scale_fill_manual(values = risk_cols, drop = FALSE) +
  labs(
    title = "b  B1 internal POI risk map",
    subtitle = "Functional dilution clusters in western and inland cities rather than appearing randomly."
  ) +
  theme_map()

panel_c <- ggplot(
  b1_scatter,
  aes(x = gaia_pct, y = d_pct, colour = risk_label, size = abs(mig))
) +
  geom_hline(yintercept = 0, linewidth = 0.35, linetype = "22", colour = "grey50") +
  geom_vline(xintercept = 150, linewidth = 0.35, linetype = "22", colour = "grey50") +
  geom_point(alpha = 0.9) +
  geom_text_repel(
    data = b1_scatter %>% filter(code %in% label_codes),
    aes(label = name),
    family = "Arial",
    size = 2.8,
    box.padding = 0.15,
    point.padding = 0.08,
    segment.size = 0.24,
    show.legend = FALSE
  ) +
  scale_colour_manual(values = risk_cols) +
  scale_size_continuous(range = c(2.2, 7.5)) +
  labs(
    title = "c  Internal heterogeneity across B1 cities",
    subtitle = "Cities with strong land expansion but POI-density decline form the most concerning subtype.",
    x = "Built-up area growth (%)",
    y = "POI density change (%)"
  ) +
  theme_chart()

panel_d <- ggplot(heat_long, aes(x = metric, y = name, fill = value)) +
  geom_tile(colour = "white", linewidth = 0.35) +
  scale_fill_gradient2(
    low = "#3D7FA6",
    mid = "white",
    high = "#C75B6A",
    midpoint = 0
  ) +
  labs(
    title = "d  Functional profile of dilution-type B1 cities",
    subtitle = "Commercial, public-service and service-radius changes show where POI contraction is most visible."
  ) +
  theme_minimal(base_family = "Arial", base_size = 9.2) +
  theme(
    axis.title = element_blank(),
    panel.grid = element_blank(),
    legend.position = "bottom",
    legend.title = element_blank(),
    axis.text.x = element_text(angle = 28, hjust = 1),
    plot.title = element_text(size = 12, face = "bold", hjust = 0),
    plot.subtitle = element_text(size = 9, hjust = 0),
    plot.margin = margin(8, 8, 8, 8)
  )

final_plot <- (panel_a + panel_b) / (panel_c + panel_d) +
  plot_layout(heights = c(1.05, 0.95))

png_path <- file.path(out_dir, "hidden_shrinking_cities_poi_v2.png")
pdf_path <- file.path(out_dir, "hidden_shrinking_cities_poi_v2.pdf")

ggsave(png_path, final_plot, width = 16, height = 11.5, units = "in", dpi = 320, bg = "white")
ggsave(pdf_path, final_plot, width = 16, height = 11.5, units = "in", device = cairo_pdf, bg = "white")

cat(png_path, "\n")
cat(pdf_path, "\n")
