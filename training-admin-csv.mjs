export function csvCell(value){let s=Array.isArray(value)?value.join(' | '):String(value??'');if(/^[\s]*[=+@\-\t\r\n]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';}
