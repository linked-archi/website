"""Refresh the teaching examples from the public, fictional VIO starter."""
import json
from pathlib import Path
import sys
from urllib.parse import quote

from pyoxigraph import RdfFormat, Store

prefix = """BASE <https://linked.archi/examples/vio/>
PREFIX v: <onto#>
PREFIX s: <http://www.w3.org/2004/02/skos/core#>
"""

queries = {
    "pricing": """SELECT (STR(?a) AS ?Application) (STR(?t) AS ?Team)
WHERE {
  GRAPH <graph/projected/archimate> {
    ?app v:usesService <id/application-service/pricing-service> .
  }
  GRAPH <graph/projected/backstage> { ?app v:ownedBy ?team }
  GRAPH <identity/graph/ids> {
    ?app s:prefLabel ?a . ?team s:prefLabel ?t .
  }
}
ORDER BY ?Application""",
    "inventory": """SELECT DISTINCT (STR(?a) AS ?Application) (STR(?t) AS ?Team)
WHERE {
  GRAPH <graph/projected/archimate> {
    <id/application-component/dynamic-packaging-engine> v:usesService ?service .
    ?supplier v:providesService ?service .
  }
  VALUES ?role { "package" "supplier" }
  BIND(IF(?role = "package", <id/application-component/dynamic-packaging-engine>, ?supplier) AS ?app)
  GRAPH <graph/projected/backstage> { ?app v:ownedBy ?team }
  GRAPH <identity/graph/ids> {
    ?app s:prefLabel ?a . ?team s:prefLabel ?t .
  }
}
ORDER BY ?Application""",
    "support": """SELECT (STR(?a) AS ?Capability) ?Source
WHERE {
  VALUES (?g ?Source) {
    (<graph/projected/archimate> "ArchiMate")
    (<graph/projected/leanix> "LeanIX")
  }
  GRAPH ?g {
    <id/application-component/inventory-hub> v:supportsCapability ?cap .
  }
  GRAPH <identity/graph/ids> { ?cap s:prefLabel ?a }
}
ORDER BY ?Capability ?Source""",
    "capability": """SELECT (STR(?c) AS ?Capability) (STR(?a) AS ?Application) (STR(?t) AS ?Team)
WHERE {
  GRAPH <graph/projected/archimate> {
    ?app v:supportsCapability <id/capability/pricing-and-yield> .
  }
  GRAPH <graph/projected/backstage> { ?app v:ownedBy ?team }
  GRAPH <identity/graph/ids> {
    <id/capability/pricing-and-yield> s:prefLabel ?c .
    ?app s:prefLabel ?a . ?team s:prefLabel ?t .
  }
}
ORDER BY ?Application""",
}


def snapshot(file):
    store = Store()
    store.load(path=file, format=RdfFormat.TRIG)
    data = {}
    for key, body in queries.items():
        query = prefix + body
        result = store.query(query)
        headers = [v.value for v in result.variables]
        rows = [[term.value for term in row] for row in result]
        if not rows:
            raise ValueError(f"No {key} results. Check the source before updating the lessons.")
        data[key] = dict(headers=headers, rows=rows,
                         url="https://linked-archi.github.io/rdf2docs/vio/sparql.html#query=" + quote(query, safe=""))
    return data


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("Pass the public starter file integrated/vio/vio.trig")
    value = snapshot(sys.argv[1])
    target = Path(__file__).parents[1] / "learn/_data/vio.json"
    target.write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
