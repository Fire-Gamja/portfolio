// 글자 선택, 이미지 드래그, 복사, 우클릭 메뉴를 막습니다. 입력칸은 그대로 쓸 수 있습니다.
{
  const css = document.createElement('style');
  css.textContent = `*{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none}
input,textarea,[contenteditable="true"]{-webkit-user-select:text!important;user-select:text!important}
img,svg,a{-webkit-user-drag:none}`;
  document.head.append(css);
  const field = e => e.target instanceof Element && e.target.closest('input,textarea,[contenteditable="true"]');
  for (const type of ['copy', 'cut', 'dragstart', 'selectstart', 'contextmenu'])
    document.addEventListener(type, e => { if (!field(e)) e.preventDefault(); }, true);
}
