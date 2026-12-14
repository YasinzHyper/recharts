import{R as t}from"./iframe-CvDmBHyS.js";import{R as p}from"./zIndexSlice-CUQROCRO.js";import{C as m}from"./ComposedChart-CV5rhHnj.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DBtsHnhg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BZU_H6nw.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CSCY67eT.js";import"./index-C_t_BTcw.js";import"./index-CS1G-Mim.js";import"./RechartsWrapper-Co3BMENt.js";import"./axisSelectors-i7XtUELk.js";import"./polarAxisSelectors-iAKJ6Is9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CHIvkbRl.js";import"./index-DnnjE1PB.js";import"./renderedTicksSlice-CcwGndCc.js";import"./index-A8xoMj0s.js";import"./fillDefinitions-DuViDaRq.js";import"./CartesianChart-D_BuogQQ.js";import"./chartDataContext-B4D4Ld85.js";import"./CategoricalChart-CBNkZzAa.js";import"./getRadiusAndStrokeWidthFromDot-CKnnTX00.js";import"./Layer-DxSk2YT6.js";import"./dataEntryStyles-D9x6SlPw.js";import"./Label-Bp-jcNo6.js";import"./Text-tDz0iMYQ.js";import"./ZIndexLayer-Ce56ItSB.js";import"./ActivePoints-BDAXoe29.js";import"./Dot-pZpd5YtL.js";import"./types-eIKn5izM.js";import"./activeStyles-Cam-BC7k.js";import"./useAnimationId-DEVIVhdk.js";import"./Symbols-Dop2ST4v.js";import"./symbol-C0QGCuyQ.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-_jlYFZ8S.js";import"./ActiveShapeUtils-DnFiyyLO.js";import"./Curve-C106cOHf.js";import"./step-mE0IP6Pw.js";import"./useEffectiveDataKey-DeIzS53J.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <defs>
            <pattern id="left" width="12" height="4" patternUnits="userSpaceOnUse">
              <rect width="4" height="4" fill="#8884d8" />
            </pattern>
            <pattern id="right" width="8" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="4" height="4" fill="#82ca9d" />
            </pattern>
          </defs>
          <Area type="monotone" dataKey="x" stroke="#8884d8" fillOpacity={1} fill="url(#left)" />
          <Area type="monotone" dataKey="y" stroke="#82ca9d" fillOpacity={1} fill="url(#right)" />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,et as __namedExportsOrder,tt as default};
