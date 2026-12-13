import{R as t}from"./iframe-V2kFFY6J.js";import{R as p}from"./zIndexSlice-C0pZPWvV.js";import{C as m}from"./ComposedChart-AIvyRZmQ.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-ocETGvKb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DpK8GuXe.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BypXD8NR.js";import"./index-BUOsQxy7.js";import"./index-B79TXv81.js";import"./RechartsWrapper-DOxC-wDd.js";import"./axisSelectors-CTsOTVr5.js";import"./polarAxisSelectors-DRZ9YFQv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BduujUIw.js";import"./index-D06StUAt.js";import"./renderedTicksSlice-D5fdRQy7.js";import"./index-DbFfnNKv.js";import"./fillDefinitions-gzoYfmjt.js";import"./CartesianChart-SsO7rnnW.js";import"./chartDataContext-CjPmHj3G.js";import"./CategoricalChart-CNGnL-NO.js";import"./getRadiusAndStrokeWidthFromDot-Cf-h8mGR.js";import"./Layer-Cxat3rQz.js";import"./dataEntryStyles-D5rS-iYb.js";import"./Label-C1xJXven.js";import"./Text-CAJzDwsZ.js";import"./ZIndexLayer-BrGY1SwO.js";import"./ActivePoints-OqRGi81-.js";import"./Dot-B1W17kuH.js";import"./types-DT1Bsrs-.js";import"./activeStyles-B4k0x5_V.js";import"./useAnimationId-Cawc8enT.js";import"./Symbols-CjK2sD7R.js";import"./symbol-CW1ELGGS.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-L9yi6H8D.js";import"./ActiveShapeUtils-BnSW_een.js";import"./Curve-X8KzKMe0.js";import"./step-CL3-pED3.js";import"./useEffectiveDataKey-CHdlngOR.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
