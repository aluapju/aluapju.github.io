(() => {
 const links=[["About","/About/"],["Restore","/Restore/"],["Report","/Report/"],["Download","/download/"],["SDK","/SDK/"],["Error Code","/error_code/"]];
 const bar=document.querySelector(".navbar");
 if(bar && !bar.dataset.anniversaryNav){
   bar.dataset.anniversaryNav="true";
   const brand=bar.querySelector(".brand");
   const brandText=brand?.textContent?.trim()||"AluaPJUnder™";
   bar.innerHTML='<a class="brand" href="/">'+brandText+'</a><button class="menu-toggle" type="button" aria-label="開啟導覽選單" aria-expanded="false"><span></span><span></span></button><nav class="nav-links" aria-label="主要導覽">'+links.map(([label,url])=>'<a href="'+url+'">'+label+'</a>').join("")+'</nav>';
   const button=bar.querySelector(".menu-toggle"),nav=bar.querySelector(".nav-links");
   button.addEventListener("click",()=>{const open=button.getAttribute("aria-expanded")==="true";button.setAttribute("aria-expanded",String(!open));nav.classList.toggle("is-open",!open)});
 }
 document.addEventListener("click",event=>{
   const link=event.target.closest("a");if(!link)return;
   if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target==="_blank"||link.hasAttribute("download"))return;
   const url=new URL(link.href,location.href);if(url.origin!==location.origin||url.href===location.href)return;
   event.preventDefault();document.documentElement.classList.add("page-exit");setTimeout(()=>location.href=url.href,320);
 });
})();