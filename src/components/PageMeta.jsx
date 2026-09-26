import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { products } from "../data/products";

const pageMeta = {
  "/": {
    title: "Shree Traders | Produce & Farm Products",
    description:
      "Explore fruits, vegetables, farm supplies, and trading products from Shree Traders.",
  },
  "/about": {
    title: "About Us | Shree Traders",
    description:
      "Learn about Shree Traders and our focus on produce and farm related products.",
  },
  "/products": {
    title: "Products | Shree Traders",
    description:
      "Browse fruits, vegetables, farm supplies, and other trading products. Contact us to check availability.",
  },
  "/farming-guid": {
    title: "Farming Guide | Shree Traders",
    description:
      "Explore general guides on soil, crop care, harvesting, and handling produce.",
  },
  "/contact": {
    title: "Contact Us | Shree Traders",
    description:
      "Contact Shree Traders with a product enquiry or to ask about availability.",
  },
};

const PageMeta = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    let meta = pageMeta[pathname] || {
      title: "Page Not Found | Shree Traders",
      description: "Explore the Shree Traders website.",
    };

    if (pathname === "/products") {
      const category = new URLSearchParams(search).get("category");
      const validCategory = products.some(
        (product) => product.category === category
      );

      if (validCategory) {
        meta = {
          title: `${category} | Shree Traders`,
          description: `Explore ${category.toLowerCase()} from Shree Traders and contact us to check availability.`,
        };
      }
    }

    document.title = meta.title;

    let descriptionTag = document.querySelector(
      'meta[name="description"]'
    );

    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.setAttribute("name", "description");
      document.head.appendChild(descriptionTag);
    }

    descriptionTag.setAttribute("content", meta.description);
  }, [pathname, search]);

  return null;
};

export default PageMeta;