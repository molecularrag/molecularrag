"""Search every book on your shelf. Needs: pip install molecularrag-cli, and MOLRAG_API_KEY."""

import json
import os
import sys

from molrag_cli import MolragClient

query = " ".join(sys.argv[1:]) or "ATP synthase proton gradient"
client = MolragClient(api_key=os.environ["MOLRAG_API_KEY"])
print(json.dumps(client.shelf_search(query, k=5), indent=2, ensure_ascii=False))
