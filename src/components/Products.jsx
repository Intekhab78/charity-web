import { motion } from "framer-motion";

function Products() {
  return (
    <div class="container pb-16 mt-0">
      <h2 class="text-2xl font-medium text-gray-800 uppercase mb-6 mt-0">
        recomended for you
      </h2>
      <div class="grid grid-cols-5 md:grid-cols-5 gap-6">
        <motion.div
          whileHover={{ y: -4 }}
          className="bg-white shadow-md rounded-xl overflow-hidden group transition-all duration-75"
        >
          {/* <!-- Image Section --> */}
          <div
            whileHover={{ y: -4 }}
            class="relative h-[215px] w-full flex items-center justify-center overflow-hidden z-20 "
          >
            <img
              src="assets/images/products/prod3.jpg"
              alt="product 1"
              class="h-full w-full max-w-full max-h-full object-contain "
            />

            {/* <!-- Hover Overlay --> */}
          </div>

          {/* <!-- Product Details --> */}
          <div class="p-5">
            <a href="#">
              <h4 class="font-semibold text-xl text-gray-900 hover:text-primary transition">
                Velvet Prayer Mat
              </h4>
            </a>

            {/* <!-- Price --> */}
            <div class="flex items-baseline space-x-2 mt-2">
              <p class="text-2xl font-bold text-primary">$45.00</p>
              <p class="text-sm line-through text-gray-400">$55.90</p>
            </div>

            {/* <!-- Rating --> */}
            <div class="flex items-center mt-2">
              <div class="flex text-yellow-400 text-sm gap-0.5">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
              </div>
              <span class="text-xs text-gray-500 ml-2">(150)</span>
            </div>
          </div>

          {/* <!-- Add to Cart --> */}
          <a
            href="#"
            class="block w-full py-2 text-center text-white bg-primary rounded-b-xl border-t hover:bg-gray-900 transition font-medium"
          >
            Add to Cart
          </a>
        </motion.div>
        {/* 2nd */}
        <motion.div
          whileHover={{ y: -4 }}
          class="bg-white shadow-md rounded-xl overflow-hidden group transition-all duration-75"
        >
          {/* <!-- Image Section --> */}
          <div class="relative h-[215px] w-full flex items-center justify-center overflow-hidden z-20">
            <img
              src="assets/images/products/prod5.webp"
              alt="product 1"
              class="h-full w-full max-w-full max-h-full object-contain "
            />

            {/* <!-- Hover Overlay --> */}
          </div>

          {/* <!-- Product Details --> */}
          <div class="p-5">
            <a href="#">
              <h4 class="font-semibold text-xl text-gray-900 hover:text-primary transition">
                Blue Tasbih
              </h4>
            </a>

            {/* <!-- Price --> */}
            <div class="flex items-baseline space-x-2 mt-2">
              <p class="text-2xl font-bold text-primary">$45.00</p>
              <p class="text-sm line-through text-gray-400">$55.90</p>
            </div>

            {/* <!-- Rating --> */}
            <div class="flex items-center mt-2">
              <div class="flex text-yellow-400 text-sm gap-0.5">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
              </div>
              <span class="text-xs text-gray-500 ml-2">(150)</span>
            </div>
          </div>

          {/* <!-- Add to Cart --> */}
          <a
            href="#"
            class="block w-full py-2 text-center text-white bg-primary rounded-b-xl border-t hover:bg-gray-900 transition font-medium"
          >
            Add to Cart
          </a>
        </motion.div>

        {/* 3rd */}
        <motion.div
          whileHover={{ y: -4 }}
          class="bg-white shadow-md rounded-xl overflow-hidden group  transition-all duration-75"
        >
          {/* <!-- Image Section --> */}
          <div class="relative h-[215px] w-full flex items-center justify-center overflow-hidden z-20">
            <img
              src="assets/images/products/prod6.webp"
              alt="product 1"
              class="h-full w-full max-w-full max-h-full object-contain "
            />

            {/* <!-- Hover Overlay --> */}
          </div>

          {/* <!-- Product Details --> */}
          <div class="p-5">
            <a href="#">
              <h4 class="font-semibold text-xl text-gray-900 hover:text-primary transition">
                Quran box
              </h4>
            </a>

            {/* <!-- Price --> */}
            <div class="flex items-baseline space-x-2 mt-2">
              <p class="text-2xl font-bold text-primary">$45.00</p>
              <p class="text-sm line-through text-gray-400">$55.90</p>
            </div>

            {/* <!-- Rating --> */}
            <div class="flex items-center mt-2">
              <div class="flex text-yellow-400 text-sm gap-0.5">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
              </div>
              <span class="text-xs text-gray-500 ml-2">(150)</span>
            </div>
          </div>

          {/* <!-- Add to Cart --> */}
          <a
            href="#"
            class="block w-full py-2 text-center text-white bg-primary rounded-b-xl border-t hover:bg-gray-900 transition font-medium"
          >
            Add to Cart
          </a>
        </motion.div>
        {/* end*3 */}

        {/* 4th */}
        <motion.div
          whileHover={{ y: -4 }}
          class="bg-white shadow-md rounded-xl overflow-hidden group transition-all duration-75"
        >
          {/* <!-- Image Section --> */}
          <div class="relative h-[215px] w-full flex items-center justify-center overflow-hidden z-20">
            <img
              src="assets/images/products/prod6.jpg"
              alt="product 1"
              class="h-full w-full max-w-full max-h-full object-contain "
            />

            {/* <!-- Hover Overlay --> */}
          </div>

          {/* <!-- Product Details --> */}
          <div class="p-5">
            <a href="#">
              <h4 class="font-semibold text-xl text-gray-900 hover:text-primary transition">
                Glass Tasbih
              </h4>
            </a>

            {/* <!-- Price --> */}
            <div class="flex items-baseline space-x-2 mt-2">
              <p class="text-2xl font-bold text-primary">$45.00</p>
              <p class="text-sm line-through text-gray-400">$55.90</p>
            </div>

            {/* <!-- Rating --> */}
            <div class="flex items-center mt-2">
              <div class="flex text-yellow-400 text-sm gap-0.5">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
              </div>
              <span class="text-xs text-gray-500 ml-2">(150)</span>
            </div>
          </div>

          {/* <!-- Add to Cart --> */}
          <a
            href="#"
            class="block w-full py-2 text-center text-white bg-primary rounded-b-xl border-t hover:bg-gray-900 transition font-medium"
          >
            Add to Cart
          </a>
        </motion.div>
        {/* end*4 */}
        {/* 5th */}
        <motion.div
          whileHover={{ y: -4 }}
          class="bg-white shadow-md rounded-xl overflow-hidden group transition-all duration-75"
        >
          {/* <!-- Image Section --> */}
          <div class="relative h-[215px] w-full flex items-center justify-center overflow-hidden z-20">
            <img
              src="assets/images/products/prod5.webp"
              alt="product 1"
              class="h-full w-full max-w-full max-h-full object-contain "
            />

            {/* <!-- Hover Overlay --> */}
          </div>

          {/* <!-- Product Details --> */}
          <div class="p-5">
            <a href="#">
              <h4 class="font-semibold text-xl text-gray-900 hover:text-primary transition">
                Glass Tasbih
              </h4>
            </a>

            {/* <!-- Price --> */}
            <div class="flex items-baseline space-x-2 mt-2">
              <p class="text-2xl font-bold text-primary">$45.00</p>
              <p class="text-sm line-through text-gray-400">$55.90</p>
            </div>

            {/* <!-- Rating --> */}
            <div class="flex items-center mt-2">
              <div class="flex text-yellow-400 text-sm gap-0.5">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
              </div>
              <span class="text-xs text-gray-500 ml-2">(150)</span>
            </div>
          </div>

          {/* <!-- Add to Cart --> */}
          <a
            href="#"
            class="block w-full py-2 text-center text-white bg-primary rounded-b-xl border-t hover:bg-gray-900 transition font-medium"
          >
            Add to Cart
          </a>
        </motion.div>

        {/* 6th */}
        <motion.div
          whileHover={{ y: -4 }}
          class="bg-white shadow-md rounded-xl overflow-hidden group transition-all duration-75"
        >
          {/* <!-- Image Section --> */}
          <div class="relative h-[215px] w-full flex items-center justify-center overflow-hidden">
            <img
              src="assets/images/products/prod7.jpg"
              alt="product 1"
              class="h-full w-full max-w-full max-h-full object-contain "
            />

            {/* <!-- Hover Overlay --> */}
          </div>

          {/* <!-- Product Details --> */}
          <div class="p-5">
            <a href="#">
              <h4 class="font-semibold text-xl text-gray-900 hover:text-primary transition">
                Glass Tasbih
              </h4>
            </a>

            {/* <!-- Price --> */}
            <div class="flex items-baseline space-x-2 mt-2">
              <p class="text-2xl font-bold text-primary">$45.00</p>
              <p class="text-sm line-through text-gray-400">$55.90</p>
            </div>

            {/* <!-- Rating --> */}
            <div class="flex items-center mt-2">
              <div class="flex text-yellow-400 text-sm gap-0.5">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
              </div>
              <span class="text-xs text-gray-500 ml-2">(150)</span>
            </div>
          </div>

          {/* <!-- Add to Cart --> */}
          <a
            href="#"
            class="block w-full py-2 text-center text-white bg-primary rounded-b-xl border-t hover:bg-gray-900 transition font-medium"
          >
            Add to Cart
          </a>
        </motion.div>
        {/* 6 end */}

        {/* 7th */}
        <motion.div
          whileHover={{ y: -4 }}
          class="bg-white shadow-md rounded-xl overflow-hidden group transition-all duration-75"
        >
          {/* <!-- Image Section --> */}
          <div class="relative h-[215px] w-full flex items-center justify-center overflow-hidden z-20">
            <img
              src="assets/images/products/prod8.webp"
              alt="product 1"
              class="h-full w-full max-w-full max-h-full object-contain "
            />

            {/* <!-- Hover Overlay --> */}
          </div>

          {/* <!-- Product Details --> */}
          <div class="p-5">
            <a href="#">
              <h4 class="font-semibold text-xl text-gray-900 hover:text-primary transition">
                Digital Tasbih
              </h4>
            </a>

            {/* <!-- Price --> */}
            <div class="flex items-baseline space-x-2 mt-2">
              <p class="text-2xl font-bold text-primary">$45.00</p>
              <p class="text-sm line-through text-gray-400">$55.90</p>
            </div>

            {/* <!-- Rating --> */}
            <div class="flex items-center mt-2">
              <div class="flex text-yellow-400 text-sm gap-0.5">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
              </div>
              <span class="text-xs text-gray-500 ml-2">(150)</span>
            </div>
          </div>

          {/* <!-- Add to Cart --> */}
          <a
            href="#"
            class="block w-full py-2 text-center text-white bg-primary rounded-b-xl border-t hover:bg-gray-900 transition font-medium"
          >
            Add to Cart
          </a>
        </motion.div>
        {/* 7 end */}

        {/* 8th */}
        <motion.div
          whileHover={{ y: -4 }}
          class="bg-white shadow-md rounded-xl overflow-hidden group transition-all duration-75"
        >
          {/* <!-- Image Section --> */}
          <div class="relative h-[215px] w-full flex items-center justify-center overflow-hidden z-20">
            <img
              src="assets/images/products/prod9.jpg"
              alt="product 1"
              class="h-full w-full max-w-full max-h-full object-contain "
            />

            {/* <!-- Hover Overlay --> */}
          </div>

          {/* <!-- Product Details --> */}
          <div class="p-5">
            <a href="#">
              <h4 class="font-semibold text-xl text-gray-900 hover:text-primary transition">
                Prayer Mat
              </h4>
            </a>

            {/* <!-- Price --> */}
            <div class="flex items-baseline space-x-2 mt-2">
              <p class="text-2xl font-bold text-primary">$45.00</p>
              <p class="text-sm line-through text-gray-400">$55.90</p>
            </div>

            {/* <!-- Rating --> */}
            <div class="flex items-center mt-2">
              <div class="flex text-yellow-400 text-sm gap-0.5">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
              </div>
              <span class="text-xs text-gray-500 ml-2">(150)</span>
            </div>
          </div>

          {/* <!-- Add to Cart --> */}
          <a
            href="#"
            class="block w-full py-2 text-center text-white bg-primary rounded-b-xl border-t hover:bg-gray-900 transition font-medium"
          >
            Add to Cart
          </a>
        </motion.div>

        {/* 8end */}
        {/* 9th */}
        <motion.div
          whileHover={{ y: -4 }}
          class="bg-white shadow-md rounded-xl overflow-hidden group transition-all duration-75"
        >
          {/* <!-- Image Section --> */}
          <div class="relative h-[215px] w-full flex items-center justify-center overflow-hidden z-20">
            <img
              src="assets/images/products/prod10.webp"
              alt="product 1"
              class="h-full w-full max-w-full max-h-full object-contain "
            />

            {/* <!-- Hover Overlay --> */}
          </div>

          {/* <!-- Product Details --> */}
          <div class="p-5">
            <a href="#">
              <h4 class="font-semibold text-xl text-gray-900 hover:text-primary transition">
                Prayer Mat
              </h4>
            </a>

            {/* <!-- Price --> */}
            <div class="flex items-baseline space-x-2 mt-2">
              <p class="text-2xl font-bold text-primary">$45.00</p>
              <p class="text-sm line-through text-gray-400">$55.90</p>
            </div>

            {/* <!-- Rating --> */}
            <div class="flex items-center mt-2">
              <div class="flex text-yellow-400 text-sm gap-0.5">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
              </div>
              <span class="text-xs text-gray-500 ml-2">(150)</span>
            </div>
          </div>

          {/* <!-- Add to Cart --> */}
          <a
            href="#"
            class="block w-full py-2 text-center text-white bg-primary rounded-b-xl border-t hover:bg-gray-900 transition font-medium"
          >
            Add to Cart
          </a>
        </motion.div>
        {/* 9 end */}

        {/* 10 satrt */}
        <motion.div
          whileHover={{ y: -4 }}
          class="bg-white shadow-md rounded-xl overflow-hidden group transition-all duration-75"
        >
          {/* <!-- Image Section --> */}
          <div class="relative h-[215px] w-full flex items-center justify-center overflow-hidden z-20">
            <img
              src="assets/images/products/prod6.jpg"
              alt="product 1"
              class="h-full w-full max-w-full max-h-full object-contain "
            />

            {/* <!-- Hover Overlay --> */}
            {/* <div
      class="absolute inset-0 bg-black/50 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition"
    >
      <a
        href="#"
        class="w-10 h-10 flex items-center justify-center rounded-full bg-red-500 text-gray-800 shadow hover:bg-primary hover:text-white transition"
        title="View Product"
      >
        <i class="fa-solid fa-magnifying-glass"></i>
      </a>

      <a
        href="#"
        class="w-10 h-10 flex items-center justify-center rounded-full bg-red-500 text-gray-800 shadow hover:bg-primary hover:text-white transition"
        title="Add to Wishlist"
      >
        <i class="fa-solid fa-heart"></i>
      </a>
    </div> */}
          </div>

          {/* <!-- Product Details --> */}
          <div class="p-5">
            <a href="#">
              <h4 class="font-semibold text-xl text-gray-900 hover:text-primary transition">
                Glass Tasbih
              </h4>
            </a>

            {/* <!-- Price --> */}
            <div class="flex items-baseline space-x-2 mt-2">
              <p class="text-2xl font-bold text-primary">$45.00</p>
              <p class="text-sm line-through text-gray-400">$55.90</p>
            </div>

            {/* <!-- Rating --> */}
            <div class="flex items-center mt-2">
              <div class="flex text-yellow-400 text-sm gap-0.5">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
              </div>
              <span class="text-xs text-gray-500 ml-2">(150)</span>
            </div>
          </div>

          {/* <!-- Add to Cart --> */}
          <a
            href="#"
            class="block w-full py-2 text-center text-white bg-primary rounded-b-xl border-t hover:bg-gray-900 transition font-medium"
          >
            Add to Cart
          </a>
        </motion.div>
        {/* 10 end */}

        {/* <div class="bg-white shadow rounded overflow-hidden group">
          <div class="relative">
            <img
              src="assets/images/products/product3.jpg"
              alt="product 1"
              class="w-full"
            />
            <div
              class="absolute inset-0 bg-black bg-opacity-40 flex items-center 
                    justify-center gap-2 opacity-0 group-hover:opacity-100 transition"
            >
              <a
                href="#"
                class="text-white text-lg w-9 h-8 rounded-full bg-primary flex items-center justify-center hover:bg-gray-800 transition"
                title="view product"
              >
                <i class="fa-solid fa-magnifying-glass"></i>
              </a>
              <a
                href="#"
                class="text-white text-lg w-9 h-8 rounded-full bg-primary flex items-center justify-center hover:bg-gray-800 transition"
                title="add to wishlist"
              >
                <i class="fa-solid fa-heart"></i>
              </a>
            </div>
          </div>
          <div class="pt-4 pb-3 px-4">
            <a href="#">
              <h4 class="uppercase font-medium text-xl mb-2 text-gray-800 hover:text-primary transition">
                Mattrass X
              </h4>
            </a>
            <div class="flex items-baseline mb-1 space-x-2">
              <p class="text-xl text-primary font-semibold">$45.00</p>
              <p class="text-sm text-gray-400 line-through">$55.90</p>
            </div>
            <div class="flex items-center">
              <div class="flex gap-1 text-sm text-yellow-400">
                <span>
                  <i class="fa-solid fa-star"></i>
                </span>
                <span>
                  <i class="fa-solid fa-star"></i>
                </span>
                <span>
                  <i class="fa-solid fa-star"></i>
                </span>
                <span>
                  <i class="fa-solid fa-star"></i>
                </span>
                <span>
                  <i class="fa-solid fa-star"></i>
                </span>
              </div>
              <div class="text-xs text-gray-500 ml-3">(150)</div>
            </div>
          </div>
          <a
            href="#"
            class="block w-full py-1 text-center text-white bg-primary border border-primary rounded-b hover:bg-transparent hover:text-primary transition"
          >
            Add to cart
          </a>
        </div> */}
      </div>
    </div>
  );
}

export default Products;
