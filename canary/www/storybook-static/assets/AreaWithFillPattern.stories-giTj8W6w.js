import{R as t}from"./iframe-DRcUkncd.js";import{R as p}from"./zIndexSlice-BShzCBqg.js";import{C as m}from"./ComposedChart-CtYUCsQy.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-BUHs2RmX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BgmRCT6K.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BMDNL3ca.js";import"./index-CAOY46Ig.js";import"./index-B912a2xp.js";import"./RechartsWrapper-CR-RxEpf.js";import"./axisSelectors-CmBQXCS7.js";import"./polarAxisSelectors-CiisbbZ4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BvHbQZxx.js";import"./index-Cr20FFfD.js";import"./renderedTicksSlice-Bw0Zpuc_.js";import"./index-Bg-ogfdO.js";import"./fillDefinitions-CyvSKawG.js";import"./CartesianChart-CfuBxwSO.js";import"./chartDataContext-BClIB1cp.js";import"./CategoricalChart-DMJ2Kzdc.js";import"./getMaxDotSize-CqX6NW8T.js";import"./dataEntryStyles-nod0SvAu.js";import"./Label-BOzhwo0D.js";import"./Text-itgR2C9b.js";import"./ZIndexLayer-oX6iMGGU.js";import"./Layer-ot8ZOjgD.js";import"./ActivePoints-CTFuvJmj.js";import"./Dot-DR_rUYuN.js";import"./types-CZOyIKkP.js";import"./Symbols-BYsGHQEm.js";import"./symbol-B6RD6gZw.js";import"./path-BBMZd4YL.js";import"./activeStyles-DsTcyyUA.js";import"./useAnimationId-CPyciU8w.js";import"./SetGraphicalItem-jbQErgHD.js";import"./ActiveShapeUtils-DkdKOV4f.js";import"./Curve-q8n8wZf1.js";import"./step-CSCVNzyc.js";import"./useEffectiveDataKey-sgghV0gd.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
