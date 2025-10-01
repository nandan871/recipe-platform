export const revealOnScroll = () => {
  const reveals = document.querySelectorAll(".reveal");
  for(const el of reveals){
    const top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 50){ el.classList.add("active"); }
  }
};
window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
