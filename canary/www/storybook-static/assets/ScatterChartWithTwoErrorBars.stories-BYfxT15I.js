import{R as r}from"./iframe-CJUrZ_AS.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as s}from"./ScatterChart-BSYZ_A9U.js";import{C as d}from"./CartesianGrid-DGlw6Vg4.js";import{X as c}from"./XAxis-CBrGbJFr.js";import{Y as y}from"./YAxis-B1o92mdj.js";import{S as h}from"./Scatter-CMODr2kv.js";import{E as e}from"./ErrorBar-BIlrlU8E.js";import{T as u}from"./Tooltip-BhFPEpg1.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D2Ytsesk.js";import"./zIndexSlice-DapLkUlh.js";import"./resolveDefaultProps-Bnn7lS7Q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B_XmAwBu.js";import"./index-CQN1AuWu.js";import"./index-Bb6SfdH8.js";import"./axisSelectors-Gm3k7wP2.js";import"./polarAxisSelectors-Byw8v3FN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DtB3nTpZ.js";import"./index-D8BuFEFa.js";import"./renderedTicksSlice-GynorgPN.js";import"./index-Doyi1zkt.js";import"./fillDefinitions-Bjx9Sk88.js";import"./CartesianChart-BQnIDakD.js";import"./chartDataContext-DRYP26Gd.js";import"./CategoricalChart-BVYymppw.js";import"./CartesianAxis-CtZAy6Qd.js";import"./tags-1ets24TJ.js";import"./Layer-DC-REsOw.js";import"./Text-DFAU42Eg.js";import"./ZIndexLayer-Drdv0erG.js";import"./Label-Dot1A4od.js";import"./types-x_Gid9jH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-MxEdJsJh.js";import"./tooltipContext-BGfLDB4R.js";import"./Curve-BushbG_g.js";import"./step-BPO4dQUu.js";import"./path-BBMZd4YL.js";import"./Symbols-CpeREEXm.js";import"./symbol-DPmoXa04.js";import"./ActiveShapeUtils-DAI3ALcw.js";import"./ErrorBarContext-DBMUBjnL.js";import"./activeStyles-B-VSuk3X.js";import"./useAnimationId-C5p4yHd7.js";import"./SetGraphicalItem-BmkbNHGD.js";import"./useEffectiveDataKey-BYkaCK75.js";import"./CSSTransitionAnimate-BFdvvJcw.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Qg3W8Kpi.js";import"./Rectangle-B1zc0nKg.js";import"./Sector-B09MZLvM.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
