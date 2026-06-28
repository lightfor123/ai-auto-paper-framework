import os
import json
from pathlib import Path

import pandas as pd
from shapely.geometry import shape, Polygon, MultiPolygon, LineString, MultiLineString


ROOT = Path(os.environ.get("FIGURE_TEMP_DIR", "output"))
CITY_GEOJSON = ROOT / "china_city_map.geojson"
NINEDASH_GEOJSON = ROOT / "china_ninedash.geojson"


def polygon_records(geojson_path: Path) -> pd.DataFrame:
    data = json.loads(geojson_path.read_text(encoding="utf-8"))
    rows = []
    feature_id = 0
    for feat in data["features"]:
        props = feat.get("properties", {})
        geom = shape(feat["geometry"])
        if isinstance(geom, Polygon):
            polys = [geom]
        elif isinstance(geom, MultiPolygon):
            polys = list(geom.geoms)
        else:
            continue

        for poly_idx, poly in enumerate(polys):
            feature_id += 1
            ring = poly.exterior.coords
            for order, (x, y) in enumerate(ring):
                rows.append(
                    {
                        "feature_id": feature_id,
                        "poly_idx": poly_idx,
                        "order": order,
                        "x": x,
                        "y": y,
                        "省代码": props.get("省代码"),
                        "省": props.get("省"),
                        "市代码": props.get("市代码"),
                        "市": props.get("市"),
                        "类型": props.get("类型"),
                    }
                )
    return pd.DataFrame(rows)


def line_records(geojson_path: Path) -> pd.DataFrame:
    data = json.loads(geojson_path.read_text(encoding="utf-8"))
    rows = []
    part_id = 0
    for feat in data["features"]:
        geom = shape(feat["geometry"])
        if isinstance(geom, LineString):
            lines = [geom]
        elif isinstance(geom, MultiLineString):
            lines = list(geom.geoms)
        else:
            continue
        for line in lines:
            part_id += 1
            for order, (x, y) in enumerate(line.coords):
                rows.append(
                    {
                        "part_id": part_id,
                        "order": order,
                        "x": x,
                        "y": y,
                    }
                )
    return pd.DataFrame(rows)


def main() -> None:
    city_df = polygon_records(CITY_GEOJSON)
    line_df = line_records(NINEDASH_GEOJSON)
    city_df.to_csv(ROOT / "china_city_map_coords.csv", index=False, encoding="utf-8-sig")
    line_df.to_csv(ROOT / "china_ninedash_coords.csv", index=False, encoding="utf-8-sig")
    print(f"city_rows={len(city_df)}")
    print(f"line_rows={len(line_df)}")


if __name__ == "__main__":
    main()
