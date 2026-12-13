import{R as r}from"./iframe-V2kFFY6J.js";import{R as c}from"./zIndexSlice-C0pZPWvV.js";import{C as d}from"./ComposedChart-AIvyRZmQ.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-ocETGvKb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DpK8GuXe.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BypXD8NR.js";import"./index-BUOsQxy7.js";import"./index-B79TXv81.js";import"./RechartsWrapper-DOxC-wDd.js";import"./axisSelectors-CTsOTVr5.js";import"./polarAxisSelectors-DRZ9YFQv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BduujUIw.js";import"./index-D06StUAt.js";import"./renderedTicksSlice-D5fdRQy7.js";import"./index-DbFfnNKv.js";import"./fillDefinitions-gzoYfmjt.js";import"./CartesianChart-SsO7rnnW.js";import"./chartDataContext-CjPmHj3G.js";import"./CategoricalChart-CNGnL-NO.js";import"./getRadiusAndStrokeWidthFromDot-Cf-h8mGR.js";import"./Layer-Cxat3rQz.js";import"./dataEntryStyles-D5rS-iYb.js";import"./Label-C1xJXven.js";import"./Text-CAJzDwsZ.js";import"./ZIndexLayer-BrGY1SwO.js";import"./ActivePoints-OqRGi81-.js";import"./Dot-B1W17kuH.js";import"./types-DT1Bsrs-.js";import"./activeStyles-B4k0x5_V.js";import"./useAnimationId-Cawc8enT.js";import"./Symbols-CjK2sD7R.js";import"./symbol-CW1ELGGS.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-L9yi6H8D.js";import"./ActiveShapeUtils-BnSW_een.js";import"./Curve-X8KzKMe0.js";import"./step-CL3-pED3.js";import"./useEffectiveDataKey-CHdlngOR.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,mt as __namedExportsOrder,at as default};
