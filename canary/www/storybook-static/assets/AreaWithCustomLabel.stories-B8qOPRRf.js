import{R as r}from"./iframe-BIHmtA2N.js";import{R as c}from"./zIndexSlice-C0ES_mdy.js";import{C as d}from"./ComposedChart-BGFgud_s.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Dhvk_8jy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BdpR2gqG.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CU4S6i35.js";import"./index-D9hlA6ac.js";import"./index-NRiXMgD2.js";import"./RechartsWrapper-DHbSedXi.js";import"./axisSelectors-DEMGcOml.js";import"./polarAxisSelectors-DfOtQy29.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-6_O0MHX7.js";import"./index-C3hx7YeG.js";import"./renderedTicksSlice-EGoRxCl1.js";import"./index-DV2GD1_9.js";import"./fillDefinitions-CR5HiSbu.js";import"./CartesianChart-CJv9DQTv.js";import"./chartDataContext-ohQo2MIZ.js";import"./CategoricalChart-zMMIWHUe.js";import"./once-Cymp7K-m.js";import"./Layer-BHn-6brr.js";import"./dataEntryStyles-DRCJciFj.js";import"./Label-CUzYTQzY.js";import"./Text-Dt5x-5Cn.js";import"./ZIndexLayer-CALCtm4O.js";import"./ActivePoints-DXJSXmzk.js";import"./Dot-Va_eP3MM.js";import"./types-C2Obrqh6.js";import"./Symbols-BtAYe0LD.js";import"./symbol-CKudb6z9.js";import"./path-BBMZd4YL.js";import"./activeStyles-CD9JS1JT.js";import"./useAnimationId-DLrVHNib.js";import"./SetGraphicalItem-BHhrCcOn.js";import"./useIsDotOffScreen-Dxmq5QZS.js";import"./ActiveShapeUtils-C_2syBcX.js";import"./Curve-Bukf6Qov.js";import"./step-1QH01R3V.js";import"./useEffectiveDataKey-DqVRdfS8.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,pt as __namedExportsOrder,at as default};
