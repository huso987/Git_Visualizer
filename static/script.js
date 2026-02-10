async function generate() {
  const repo = document.getElementById("repo").value;

  const res = await fetch(`/generate?repo_url=${repo}`, {
    method: "POST"
  });

  const data = await res.json();
  drawGraph(data);
}

function drawGraph(data) {
  document.getElementById("graph").innerHTML = "";

  const width = 1000;
  const height = 550;

  const svg = d3
    .select("#graph")
    .append("svg")
    .attr("width", width)
    .attr("height", height);

  const nodes = data.nodes.map(id => ({
    id,
    info: data.commits[id]
  }));

  const links = data.edges.map(e => ({
    source: e[0],
    target: e[1]
  }));

  const simulation = d3.forceSimulation(nodes)
    .force("link", d3.forceLink(links).id(d => d.id).distance(120))
    .force("charge", d3.forceManyBody().strength(-350))
    .force("center", d3.forceCenter(width / 2, height / 2));

  const link = svg.append("g")
    .selectAll("line")
    .data(links)
    .enter()
    .append("line")
    .attr("stroke", "#64748b")
    .attr("stroke-width", 2);

  const node = svg.append("g")
    .selectAll("circle")
    .data(nodes)
    .enter()
    .append("circle")
    .attr("r", 12)
    .attr("fill", "#38bdf8")
    .call(
      d3.drag()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended)
    );

  // 🔥 COMMIT LABEL (kısa SHA)
  const label = svg.append("g")
    .selectAll("text")
    .data(nodes)
    .enter()
    .append("text")
    .text(d => d.id.substring(0, 7))
    .attr("font-size", "10px")
    .attr("fill", "white");

  // 🔥 TOOLTIP (commit message)
  node.append("title")
    .text(d =>
      `Author: ${d.info.author}\n` +
      `Message: ${d.info.message}\n` +
      `Date: ${d.info.date}`
    );

  simulation.on("tick", () => {
    link
      .attr("x1", d => d.source.x)
      .attr("y1", d => d.source.y)
      .attr("x2", d => d.target.x)
      .attr("y2", d => d.target.y);

    node
      .attr("cx", d => d.x)
      .attr("cy", d => d.y);

    label
      .attr("x", d => d.x + 14)
      .attr("y", d => d.y + 4);
  });

  function dragstarted(event, d) {
    if (!event.active) simulation.alphaTarget(0.3).restart();
    d.fx = d.x;
    d.fy = d.y;
  }

  function dragged(event, d) {
    d.fx = event.x;
    d.fy = event.y;
  }

  function dragended(event, d) {
    if (!event.active) simulation.alphaTarget(0);
    d.fx = null;
    d.fy = null;
  }
}

