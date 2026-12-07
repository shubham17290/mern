// 1. DOM Elements
const postsGrid = document.getElementById("posts-grid");
const loadingText = document.getElementById("loading");
const refreshBtn = document.getElementById("refresh-btn");

// 2. Helper: Decode HTML Entities
function decodeHTML(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

// 3. Helper: Format Numbers
function formatNumber(num) {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "k";
  }
  return num;
}

// --- THE FALLBACK: Fake WSB Data ---
const mockPosts = [
  {
    data: {
      title: "GME to the moon 🚀🚀🚀 (Not financial advice)",
      author: "DeepFuckingValue",
      ups: 69420,
      num_comments: 1337,
      permalink: "/r/wallstreetbets/comments/mock1/",
      url_overridden_by_dest: "https://i.imgflip.com/4/4w5k2.jpg"
    }
  },
  {
    data: {
      title: "Lost my entire life savings on 0DTE SPY puts. AMA.",
      author: "Autist_Prime",
      ups: 12500,
      num_comments: 842,
      permalink: "/r/wallstreetbets/comments/mock2/",
      url_overridden_by_dest: "https://i.imgflip.com/4/4w5k2.jpg"
    }
  },
  {
    data: {
      title: "My wife's boyfriend let me buy one (1) share of TSLA",
      author: "Tendie_Master",
      ups: 8400,
      num_comments: 420,
      permalink: "/r/wallstreetbets/comments/mock3/",
      url_overridden_by_dest: "https://i.imgflip.com/4/4w5k2.jpg"
    }
  },
  {
    data: {
      title: "Technical analysis: The line goes down, so I buy more.",
      author: "Stonks_Only",
      ups: 3100,
      num_comments: 115,
      permalink: "/r/wallstreetbets/comments/mock4/",
      url_overridden_by_dest: "https://i.imgflip.com/4/4w5k2.jpg"
    }
  }
];

// 4. Fetch Reddit Data
async function fetchRedditPosts() {
  loadingText.style.display = "block";
  loadingText.textContent = "Fetching loss porn and gains...";
  loadingText.style.color = "var(--accent-green)";
  postsGrid.innerHTML = "";

  const targetUrl = "https://www.reddit.com/r/Wallstreetbets/top.json?limit=20";
  const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(targetUrl)}`;

  try {
    const response = await fetch(proxyUrl);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const posts = data.data.children;

    loadingText.style.display = "none";
    renderPosts(posts);
  } catch (error) {
    console.warn("Reddit API failed. Loading mock data instead.", error);

    // --- HUMAN TOUCH: Show a warning, then load the mock data ---
    loadingText.innerHTML = `<span style="color: #da3633;">⚠️ Reddit's API is blocking us. Showing simulated feed.</span>`;

    setTimeout(() => {
      loadingText.style.display = "none";
      renderPosts(mockPosts);
    }, 1500); // Wait 1.5 seconds so the user can read the warning
  }
}

// 5. Render the Posts
function renderPosts(posts) {
  posts.forEach((post) => {
    const postData = post.data;

    // Skip stickied posts (only relevant for real Reddit data)
    if (postData.stickied) return;

    const title = decodeHTML(postData.title);
    const author = postData.author;
    const upvotes = postData.ups;
    const numComments = postData.num_comments;
    const permalink = `https://www.reddit.com${postData.permalink}`;

    // Image logic
    let imageUrl = "https://via.placeholder.com/400x200?text=No+Image";

    if (
      postData.url_overridden_by_dest &&
      postData.url_overridden_by_dest.match(/\.(jpeg|jpg|gif|png)$/) != null
    ) {
      imageUrl = postData.url_overridden_by_dest;
    } else if (
      postData.preview &&
      postData.preview.images &&
      postData.preview.images[0]
    ) {
      imageUrl = postData.preview.images[0].source.url.replace(/&amp;/g, "&");
    }

    // Create Card Element
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
            <img src="${imageUrl}" class="card-image" alt="Post thumbnail" onerror="this.src='https://via.placeholder.com/400x200?text=Image+Failed+to+Load'">
            <div class="card-content">
                <a href="${permalink}" target="_blank" rel="noopener noreferrer" class="card-title">
                    ${title}
                </a>
                <div class="card-footer">
                    <div class="stats">
                        <span class="upvotes">▲ ${formatNumber(upvotes)}</span>
                        <span class="comments">💬 ${formatNumber(numComments)}</span>
                    </div>
                    <span class="author">u/${author}</span>
                </div>
            </div>
        `;

    postsGrid.appendChild(card);
  });
}

// 6. Event Listeners
refreshBtn.addEventListener("click", fetchRedditPosts);

// 7. Initialize App
fetchRedditPosts();
