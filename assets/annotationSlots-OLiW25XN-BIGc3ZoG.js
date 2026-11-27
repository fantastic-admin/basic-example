
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.hurui.me
 */
  
function e(e){return{showGroupActions:e?.showGroupActions??!0,useOutline:e?.useOutline??!0,outlineThickness:e?.outlineThickness??1,outlineColor:e?.outlineColor??null}}var t=[`annotator-action-close`,`annotator-action-color`,`annotator-action-draw`,`annotator-action-undo`,`annotator-action-redo`,`annotator-action-delete`,`annotator-action-select-multiple`,`annotator-action-group`,`annotator-action-ungroup`];function n(e,t){switch(e){case`annotator-action-color`:return{color:t.color};case`annotator-action-draw`:return{mode:t.mode};case`annotator-action-select-multiple`:return{isSelecting:t.isSelecting};case`annotator-action-group`:case`annotator-action-ungroup`:case`annotator-action-undo`:case`annotator-action-redo`:case`annotator-action-delete`:return{disabled:t.disabled};default:return{}}}export{n,t as r,e as t};