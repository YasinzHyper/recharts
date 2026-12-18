import{R as t}from"./iframe-BOWF0YJd.js";import{R as p}from"./zIndexSlice-y3g5f3kP.js";import{C as m}from"./ComposedChart-DmedlcRN.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-j9M_MV9m.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D2Vdjeip.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DGA4yTjQ.js";import"./index-BIhZcRKB.js";import"./index-BDYuYbct.js";import"./RechartsWrapper-6OaautvT.js";import"./axisSelectors-BgnBlLNO.js";import"./polarAxisSelectors-BX4sx54e.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-RkPTJOgE.js";import"./index-C175IBuv.js";import"./renderedTicksSlice-B1Tb4SIL.js";import"./index-BWW7EHU0.js";import"./fillDefinitions-BO6wOpcv.js";import"./CartesianChart-BiQ3ssiu.js";import"./chartDataContext-elxmOV5B.js";import"./CategoricalChart-BnVP_vL5.js";import"./getMaxDotSize-CBX_XT7e.js";import"./dataEntryStyles-HikRwyqg.js";import"./Label-tS2MBVpr.js";import"./Text-aBRNBg1Q.js";import"./ZIndexLayer-BN9L0sE4.js";import"./Layer-LnomMGR9.js";import"./ActivePoints-Ddpggc0-.js";import"./Dot-bLyAdmST.js";import"./types-CEgTdpw8.js";import"./Symbols-w2TJPALi.js";import"./symbol-bp7fGYh9.js";import"./path-BBMZd4YL.js";import"./activeStyles-DXXivFru.js";import"./useAnimationId-C9Ks0zT5.js";import"./SetGraphicalItem-BuyJadcn.js";import"./ActiveShapeUtils-DyrHiXed.js";import"./Curve-tuA8FQs9.js";import"./step-Cdc-Nq6U.js";import"./useEffectiveDataKey-H6PRqwre.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
