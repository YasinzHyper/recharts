import{R as r}from"./iframe-BwxvmasO.js";import{R as c}from"./zIndexSlice-OeoehqgX.js";import{C as d}from"./ComposedChart-CFAnQ3wF.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Bzzj9I6z.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CSLOXKWX.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BBiklDFK.js";import"./index-BhDrJ4K3.js";import"./index-BL-z77cI.js";import"./RechartsWrapper-5BbnX7px.js";import"./axisSelectors-BJvmYUuP.js";import"./polarAxisSelectors-DD75-Mzh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Di7gJeAy.js";import"./index-C3Ung9a5.js";import"./renderedTicksSlice-DoxxjD6a.js";import"./index-C8uSausM.js";import"./fillDefinitions-Bu4UiI3a.js";import"./CartesianChart-B31uQ8c8.js";import"./chartDataContext-FQ3vTSri.js";import"./CategoricalChart-MgyvOtv8.js";import"./getMaxDotSize-Cn28czqb.js";import"./dataEntryStyles-CKwCDeMV.js";import"./Label-BW4W5TrR.js";import"./Text-BlS1f3Tv.js";import"./ZIndexLayer-CW1pZUa9.js";import"./Layer-SKlGMdyM.js";import"./ActivePoints-wocTXdS6.js";import"./Dot-BEz1I-rx.js";import"./types-CYNM6gIW.js";import"./Symbols-BdxM18WG.js";import"./symbol-B3mOho1i.js";import"./path-BBMZd4YL.js";import"./activeStyles-SH6DOaRh.js";import"./useAnimationId-B4wb4ruk.js";import"./SetGraphicalItem-CzQzu6b3.js";import"./ActiveShapeUtils-CRkNUe-Q.js";import"./Curve-CLQC80wR.js";import"./step-DcuUm-9v.js";import"./useEffectiveDataKey-DHTNAmJD.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
