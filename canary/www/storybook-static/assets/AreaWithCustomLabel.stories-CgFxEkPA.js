import{R as r}from"./iframe-DRbvObjB.js";import{R as c}from"./zIndexSlice-bDOJXPhk.js";import{C as d}from"./ComposedChart-BK5JbViA.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CQ7sRm1k.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Chna9_Ox.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C27g7jfy.js";import"./index-Bdd3edru.js";import"./index-Dcwx0_sO.js";import"./RechartsWrapper-D_WTvBvc.js";import"./axisSelectors-VEbOygWu.js";import"./polarAxisSelectors-BBDj6Gpt.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BUSY07Ws.js";import"./index-BKCDDqAu.js";import"./renderedTicksSlice-BJqvgGwh.js";import"./index-uvXw_Xuf.js";import"./fillDefinitions-Qz96PyY4.js";import"./CartesianChart-DFj3LCcH.js";import"./chartDataContext-BF-nZlVC.js";import"./CategoricalChart-Dfg-wQEe.js";import"./getRadiusAndStrokeWidthFromDot-CL3sN8y6.js";import"./Layer-C3_kgvWW.js";import"./dataEntryStyles-B3sL185S.js";import"./Label-DQF_cG0r.js";import"./Text-C5dgdG6d.js";import"./ZIndexLayer-BqqV4vDi.js";import"./ActivePoints-DF_95eHk.js";import"./Dot-BjYerd2u.js";import"./types-BO7fdMdQ.js";import"./activeStyles-8fVRN6Tj.js";import"./useAnimationId-DF-puSff.js";import"./Symbols-C3JLVYcN.js";import"./symbol-DeKa6oE6.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-PaTb8B2Y.js";import"./ActiveShapeUtils-C7sUCC_L.js";import"./Curve-BVoNJ7Nr.js";import"./step-Qxa060Cg.js";import"./useEffectiveDataKey-BCpG2ZkJ.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
