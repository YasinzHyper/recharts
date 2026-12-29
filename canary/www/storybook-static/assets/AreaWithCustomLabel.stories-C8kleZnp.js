import{R as r}from"./iframe-CjJvU47v.js";import{R as c}from"./zIndexSlice-2xiPimMt.js";import{C as d}from"./ComposedChart-DJWyFNH6.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-FGCbYeeL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BkfJrHUf.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-OsGFyRNn.js";import"./index-Df8t_Isu.js";import"./index-BM1Kdwhg.js";import"./RechartsWrapper-ChXKQFoS.js";import"./axisSelectors-Cp__Wzs4.js";import"./viewport-Detbr-sy.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CEMSnDC_.js";import"./index-Dwlk1Iiz.js";import"./renderedTicksSlice-BsrMKgb5.js";import"./index-BgUqIq5B.js";import"./fillDefinitions-FcKfBuCs.js";import"./CartesianChart-DCvOmsGn.js";import"./chartDataContext-ijZG1aSu.js";import"./CategoricalChart-CtWD8LDk.js";import"./once-Cymp7K-m.js";import"./Layer-CESv7OIc.js";import"./dataEntryStyles-C3K48y4f.js";import"./Label-COFh-XYn.js";import"./Text-DbBydsH3.js";import"./ZIndexLayer-B_j6ouwU.js";import"./ActivePoints-C5HS_qBX.js";import"./Dot-CJPYZA_J.js";import"./types-CPm3eBXZ.js";import"./Symbols-D6kI3ebu.js";import"./symbol-BzPK1OVM.js";import"./path-BBMZd4YL.js";import"./activeStyles-HFcTHuUE.js";import"./useAnimationId-D7yx4k1v.js";import"./SetGraphicalItem-C2toU33M.js";import"./useIsDotOffScreen-CIK7ipsJ.js";import"./zoomAnimationRegistry-vDOc2be2.js";import"./ActiveShapeUtils-DBnPyaNk.js";import"./Curve-CoxOw1fg.js";import"./step-CABr1Ukq.js";import"./useEffectiveDataKey-D60xzewK.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
