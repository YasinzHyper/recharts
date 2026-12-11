import{R as r}from"./iframe-CdGwQrRE.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-LnLlv7RE.js";import{C as d}from"./CartesianGrid-Lyb0yI6N.js";import{X as c}from"./XAxis-C1ZucXuj.js";import{Y as y}from"./YAxis-Bd_ag9Xg.js";import{S as h}from"./Scatter-Ck5fQIqS.js";import{E as e}from"./ErrorBar-XcACHjTx.js";import{T as u}from"./Tooltip-Bq_1pKC9.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CbZbt7bI.js";import"./zIndexSlice-Ca1ePqLw.js";import"./resolveDefaultProps-DTQdKM9G.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BJFe8B0f.js";import"./index-56blxIOh.js";import"./index-CnTp9eOO.js";import"./axisSelectors-BMhoa-G-.js";import"./polarAxisSelectors-DDa8A7dB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CEpOs3Tx.js";import"./index-gK-7xYbf.js";import"./renderedTicksSlice-B9cLPWoV.js";import"./index-CQ2GFVtx.js";import"./fillDefinitions-DQLM8TUe.js";import"./CartesianChart-BoR_ntpz.js";import"./chartDataContext-uMuyNSaP.js";import"./CategoricalChart-BnAbw-Xv.js";import"./CartesianAxis-JxDySBQt.js";import"./tags-1ets24TJ.js";import"./Layer-DAHRQ5jH.js";import"./Text-VhmZZvN6.js";import"./ZIndexLayer-BjIU7D_g.js";import"./Label--0-Uvekt.js";import"./types-Cs868-hy.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-BNlTKdL7.js";import"./activeStyles--n6g6ACz.js";import"./useAnimationId-SUcPX_E2.js";import"./Curve-2Q7J2WuF.js";import"./step-Bfwt7zrO.js";import"./path-BBMZd4YL.js";import"./tooltipContext-CTjR-46T.js";import"./Symbols-Bq5ZvxIA.js";import"./symbol-CTomD_Jk.js";import"./ActiveShapeUtils-C3rXnBEU.js";import"./ErrorBarContext-D0rQB5jO.js";import"./SetGraphicalItem-BuOHwwEq.js";import"./useEffectiveDataKey-CTulIY5O.js";import"./CSSTransitionAnimate-BE0zy6HT.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BRt_wtj2.js";import"./Rectangle-QOXHYj-S.js";import"./Sector-BryoxC4O.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: (args: Args) => {
    const data = [{
      x: 100,
      y: 200,
      errorY: 30,
      errorX: 30
    }, {
      x: 120,
      y: 100,
      errorY: [500, 30],
      errorX: [200, 30]
    }, {
      x: 170,
      y: 300,
      errorY: [10, 20],
      errorX: 20
    }, {
      x: 140,
      y: 250,
      errorY: 30,
      errorX: 20
    }, {
      x: 150,
      y: 400,
      errorY: [20, 300],
      errorX: 30
    }, {
      x: 110,
      y: 280,
      errorY: 40,
      errorX: 40
    }];
    return <ScatterChart width={400} height={400} margin={{
      top: 20,
      right: 20,
      bottom: 20,
      left: 20
    }} layout={args.layout}>
        <CartesianGrid />
        <XAxis type="number" dataKey="x" name="stature" unit="cm" allowDataOverflow={args.allowDataOverflow} />
        <YAxis type="number" dataKey="y" name="weight" unit="kg" allowDataOverflow={args.allowDataOverflow} />
        <Scatter name="A school" data={data} fill="blue">
          {/* This ErrorBar does render, but it does not extend the domain of XAxis unfortunately */}
          <ErrorBar dataKey="errorX" width={2} strokeWidth={3} stroke="green" direction="x" />
          <ErrorBar dataKey="errorY" width={4} strokeWidth={2} stroke="red" direction="y" />
        </Scatter>
        <Tooltip cursor={{
        strokeDasharray: '3 3'
      }} />
      </ScatterChart>;
  },
  args: getStoryArgsFromArgsTypesObject(ScatterChartArgs),
  parameters: {
    controls: {
      include: ['layout', 'allowDataOverflow']
    }
  }
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Xr as __namedExportsOrder,Er as default};
