import{R as r}from"./iframe-odmyyXkA.js";import{R as c}from"./zIndexSlice-BGa8c8vQ.js";import{C as d}from"./ComposedChart-Dr99tKxn.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DcYbl8kr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CsCwOl3m.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-st-VCmV0.js";import"./index-1srybQT4.js";import"./index-CE3gbA1c.js";import"./RechartsWrapper-Dmh6BkgP.js";import"./axisSelectors-BY4MbHx5.js";import"./polarAxisSelectors-D_0Zh59T.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CpFVam3b.js";import"./index-DDfaQcMU.js";import"./renderedTicksSlice-OIAyQ9vH.js";import"./index-BtLC2Azz.js";import"./fillDefinitions-9eGEexlI.js";import"./CartesianChart-Ba8IT4Dv.js";import"./chartDataContext-Cy2OAzCj.js";import"./CategoricalChart-DSzJhKcE.js";import"./once-Cymp7K-m.js";import"./Layer-D4HU0Mm8.js";import"./dataEntryStyles-DVKBAOX2.js";import"./Label-C8MMZqPe.js";import"./Text-CbgNmpzC.js";import"./ZIndexLayer-C7wkb09F.js";import"./ActivePoints-7mqZlHJa.js";import"./Dot-DEy31QRt.js";import"./types-BWkqFJhF.js";import"./Symbols-G-3qTQ2p.js";import"./symbol-BUtRgYTK.js";import"./path-BBMZd4YL.js";import"./activeStyles-g7XLZhTA.js";import"./useAnimationId-Cy7FBVNL.js";import"./SetGraphicalItem-lzHK9JP1.js";import"./useIsDotOffScreen-C_U4rsSA.js";import"./zoomAnimationRegistry-Da7qaJ5-.js";import"./ActiveShapeUtils-Bkbgwws1.js";import"./Curve-D5pazv03.js";import"./step-BokTqpjW.js";import"./useEffectiveDataKey-CE1KTdm2.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,st as __namedExportsOrder,pt as default};
