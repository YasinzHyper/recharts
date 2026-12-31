import{R as r}from"./iframe-DL2MRCI4.js";import{R as c}from"./zIndexSlice-BC0fekDe.js";import{C as d}from"./ComposedChart-pj0MlniI.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-tZJTzBAE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DenRjzVr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BxSfNcYK.js";import"./index-DTYzIdTr.js";import"./index-C4H958k-.js";import"./RechartsWrapper-C9WLwCQb.js";import"./axisSelectors-Cf09jcmP.js";import"./viewport-wigjqNth.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CCDuVP8q.js";import"./index-DK2P2GBZ.js";import"./renderedTicksSlice-Cg0rNwzM.js";import"./index-DFRakvMR.js";import"./fillDefinitions-DIw-10sF.js";import"./CartesianChart-DBMdzCIq.js";import"./chartDataContext-j7BMbUVb.js";import"./CategoricalChart-BLkNCqs-.js";import"./once-Cymp7K-m.js";import"./Layer-CAZvTeG2.js";import"./dataEntryStyles-Du6sDaJ3.js";import"./Label-CSjOKUxK.js";import"./Text-CoNjQ-7Y.js";import"./ZIndexLayer-B0_8wlw-.js";import"./ActivePoints-CfEZuAAg.js";import"./Dot-U6FpEsNp.js";import"./types-Bv57LQRv.js";import"./Symbols-BkafPX4U.js";import"./symbol-DICpaMLh.js";import"./path-BBMZd4YL.js";import"./activeStyles-Bmm2OP29.js";import"./useAnimationId-Bb3kcev8.js";import"./SetGraphicalItem-BBIy7E0H.js";import"./useIsDotOffScreen-DOg6bxF1.js";import"./zoomAnimationRegistry-Go8dlmx2.js";import"./ActiveShapeUtils-BBDGVX18.js";import"./Curve-BSYpLS0l.js";import"./step-Bl4JyX16.js";import"./useEffectiveDataKey-reTbFy5Z.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
