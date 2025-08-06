const gallery = document.getElementById("gallery");
const searchBar = document.getElementById("search-bar");

// Default images to load on page start
let images = [
  {
    title: "Lord Shiva",
    url: "https://www.bing.com/th/id/OIP.79uBsCLYegaZHDY0WojlPQHaHa?w=194&h=211&c=8&rs=1&qlt=70&o=7&cb=thws4&dpr=1.3&pid=3.1&rm=3"
  },
  {
    title: "Mountain View",
    url: "https://www.bing.com/th/id/OIP.gabnTIrb9_VUBujEuAZp1QHaEK?w=270&h=211&c=8&rs=1&qlt=70&o=7&cb=thws4&dpr=1.3&pid=3.1&rm=3"
  },
  {
    title: "Smily Face",
    url: "https://www.bing.com/th/id/OIP._qwwX1QkZuPj-Zb5qqJ_OQHaEM?w=270&h=211&c=8&rs=1&qlt=70&o=7&cb=thws4&dpr=1.3&pid=3.1&rm=3"
  },
  {
    title: "Forest Path",
    url: "https://www.bing.com/th/id/OIP.Mvcr0QDsGXOx29cSBfXd6AHaE7?w=272&h=211&c=8&rs=1&qlt=70&o=7&cb=thws4&dpr=1.3&pid=3.1&rm=3"
  },
  {
    title: "Desert Dunes",
    url: "https://www.bing.com/th/id/OIF.gR533cJChBq9jFq43XPzvg?w=257&h=211&c=8&rs=1&qlt=70&o=7&cb=thws4&dpr=1.3&pid=3.1&rm=3"
  },
  {
    title: "Sea Dawn",
    url: "https://images.pexels.com/photos/1188083/pexels-photo-1188083.png?cs=srgb&dl=sea-dawn-nature-1188083.jpg&fm=jpg"
  }
];

// Load default images on page load
document.addEventListener('DOMContentLoaded', function() {
  displayImages(images);
});

function addImage() {
  const title = document.getElementById("image-title").value.trim();
  const url = document.getElementById("image-url").value.trim();

  if (!title || !url) {
    alert("Please enter both title and URL.");
    return;
  }

  const image = { title, url };
  images.push(image);
  document.getElementById("image-title").value = '';
  document.getElementById("image-url").value = '';

  displayImages(images);
}

function displayImages(imagesToDisplay) {
  gallery.innerHTML = "";

  if (imagesToDisplay.length === 0) {
    gallery.innerHTML = "<p>No images found</p>";
    return;
  }

  imagesToDisplay.forEach((image) => {
    // Create main container box
    const imageBox = document.createElement("div");
    imageBox.className = "image-box";

    // Create image container
    const imageContainer = document.createElement("div");
    imageContainer.className = "image-container";

    const img = document.createElement("img");
    img.src = image.url;
    img.alt = image.title;
    img.loading = "lazy";

    // Create info container
    const infoContainer = document.createElement("div");
    infoContainer.className = "info-container";

    const title = document.createElement("h3");
    title.className = "image-title";
    title.textContent = image.title;

    const urlDisplay = document.createElement("p");
    urlDisplay.className = "image-url";
    urlDisplay.textContent = image.url;

    // Assemble the structure
    imageContainer.appendChild(img);
    infoContainer.appendChild(title);
    infoContainer.appendChild(urlDisplay);
    
    imageBox.appendChild(imageContainer);
    imageBox.appendChild(infoContainer);
    
    gallery.appendChild(imageBox);
  });
}

function filterImages() {
  const query = searchBar.value.toLowerCase();
  const filtered = images.filter((img) => img.title.toLowerCase().includes(query));
  displayImages(filtered);
}
