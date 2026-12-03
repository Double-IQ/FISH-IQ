import { listProviders } from "./data/provider-registry.js";

const providers = listProviders();
const list = document.querySelector("#provider-list");
const count = document.querySelector("#provider-count");

count.textContent = `${providers.length} providers`;

for (const provider of providers) {
  const row = document.createElement("article");
  row.className = "provider-row";

  const details = document.createElement("div");
  const name = document.createElement("div");
  name.className = "provider-name";
  name.textContent = provider.name;
  const description = document.createElement("div");
  description.className = "provider-desc";
  description.textContent = provider.description;
  details.append(name, description);

  const state = document.createElement("span");
  state.className = "provider-state";
  state.textContent = provider.statusLabel;

  row.append(details, state);
  list.append(row);
}
