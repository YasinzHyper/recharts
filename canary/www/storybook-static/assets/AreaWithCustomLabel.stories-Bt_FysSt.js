import{R as r}from"./iframe-BADTjrO6.js";import{R as c}from"./zIndexSlice-CPiOKq-N.js";import{C as d}from"./ComposedChart-DWOSokch.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-D-lGVmY8.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CZc5HTAf.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DMJoMsxW.js";import"./index-srnElMDp.js";import"./index-BtcxZCjZ.js";import"./RechartsWrapper-CUxzR_sj.js";import"./axisSelectors-CHkkIZOV.js";import"./polarAxisSelectors-CkiknROv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-cyC5eL7a.js";import"./index-CuApq7Ie.js";import"./renderedTicksSlice-BPYiHfbF.js";import"./index-CuV2IPFj.js";import"./fillDefinitions-Cg5HP0hC.js";import"./CartesianChart-BZyso7NK.js";import"./chartDataContext-C4BN1yTi.js";import"./CategoricalChart-DUys6FP2.js";import"./useIsDotOffScreen-B9LHL5b-.js";import"./dataEntryStyles-Czv8DSI7.js";import"./Label-Doa3Qv7i.js";import"./Text-BeWcyGST.js";import"./ZIndexLayer-cuZCKxvW.js";import"./Layer-nlwBpTGL.js";import"./ActivePoints-LeSq6k1P.js";import"./Dot-BFO-TbN_.js";import"./types-wbeP-xPP.js";import"./Symbols-BsFJgbfv.js";import"./symbol-DtF1zCez.js";import"./path-BBMZd4YL.js";import"./activeStyles-B9yLvQHp.js";import"./useAnimationId-BTKXb1ri.js";import"./SetGraphicalItem-mSQI8vKo.js";import"./ActiveShapeUtils-dFdpjbvn.js";import"./Curve-D8RPEYbs.js";import"./step-G8-NEw4c.js";import"./useEffectiveDataKey-DcO0K8xH.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
